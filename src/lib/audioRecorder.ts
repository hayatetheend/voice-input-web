let mediaRecorder: MediaRecorder | null = null
let audioChunks: Blob[] = []

export async function startRecording(): Promise<void> {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true })

    // ブラウザがサポートするMIMEタイプを使用
    const mimeType = MediaRecorder.isTypeSupported('audio/webm;codecs=opus')
      ? 'audio/webm;codecs=opus'
      : 'audio/webm'

    mediaRecorder = new MediaRecorder(stream, { mimeType })

    audioChunks = []

    mediaRecorder.ondataavailable = (event) => {
      if (event.data.size > 0) {
        audioChunks.push(event.data)
      }
    }

    mediaRecorder.start()
  } catch (error) {
    if (error instanceof DOMException && error.name === 'NotAllowedError') {
      throw new Error('マイクへのアクセスが拒否されました。ブラウザの設定でマイクを許可してください。')
    }
    throw error
  }
}

export async function stopRecording(): Promise<Blob> {
  return new Promise((resolve, reject) => {
    if (!mediaRecorder) {
      reject(new Error('録音が開始されていません'))
      return
    }

    mediaRecorder.onstop = () => {
      const blob = new Blob(audioChunks, { type: audioChunks[0]?.type || 'audio/webm' })

      // メディアストリームを停止
      if (mediaRecorder?.stream) {
        mediaRecorder.stream.getTracks().forEach(track => track.stop())
      }

      resolve(blob)
    }

    mediaRecorder.onerror = (event) => {
      reject(new Error(`録音エラー: ${event}`))
    }

    mediaRecorder.stop()
  })
}
