export async function transcribeAudio(audioBlob: Blob): Promise<string> {
  const apiKey = localStorage.getItem('whisperApiKey')

  if (!apiKey) {
    throw new Error('Whisper API キーが設定されていません。設定画面でAPIキーを入力してください。')
  }

  const formData = new FormData()
  formData.append('file', audioBlob, 'recording.webm')
  formData.append('model', 'whisper-1')
  formData.append('language', 'ja')
  formData.append('response_format', 'text')

  const response = await fetch('https://api.openai.com/v1/audio/transcriptions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`
    },
    body: formData
  })

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}))
    const errorMessage = errorData.error?.message || `Whisper APIエラー (${response.status})`
    throw new Error(errorMessage)
  }

  const transcription = await response.text()
  return transcription.trim()
}
