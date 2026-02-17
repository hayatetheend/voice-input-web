import { useState, useCallback, useEffect } from 'react'
import * as audioRecorder from '../lib/audioRecorder'
import { transcribeAudio } from '../lib/whisperApi'
import { refineText } from '../lib/groqApi'
import { copyToClipboard } from '../lib/clipboard'

type Status = 'idle' | 'recording' | 'transcribing' | 'refining' | 'done'

export function useVoiceInput() {
  const [status, setStatus] = useState<Status>('idle')
  const [result, setResult] = useState<string>('')
  const [error, setError] = useState<string | null>(null)

  const startRecording = useCallback(async () => {
    try {
      setStatus('recording')
      setError(null)
      await audioRecorder.startRecording()
    } catch (err) {
      const message = err instanceof Error ? err.message : 'マイクへのアクセスに失敗しました'
      setError(message)
      setStatus('idle')
    }
  }, [])

  const stopRecording = useCallback(async () => {
    try {
      const audioBlob = await audioRecorder.stopRecording()

      setStatus('transcribing')
      const rawText = await transcribeAudio(audioBlob)

      setStatus('refining')
      const mode = localStorage.getItem('refineMode') || 'refine'
      const refined = await refineText(rawText, mode)

      setResult(refined)
      await copyToClipboard(refined)
      setStatus('done')

      setTimeout(() => setStatus('idle'), 2000)
    } catch (err) {
      const message = err instanceof Error ? err.message : '処理中にエラーが発生しました'
      setError(message)
      setStatus('idle')
    }
  }, [])

  // スペースキー対応
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // 入力フィールドにフォーカスがある場合はスキップ
      const target = e.target as HTMLElement
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') {
        return
      }

      if (e.code === 'Space' && status === 'idle') {
        e.preventDefault()
        startRecording()
      }
    }

    const handleKeyUp = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') {
        return
      }

      if (e.code === 'Space' && status === 'recording') {
        e.preventDefault()
        stopRecording()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
    }
  }, [status, startRecording, stopRecording])

  return { status, result, error, startRecording, stopRecording }
}
