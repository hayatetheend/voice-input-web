const PROMPTS: Record<string, string> = {
  refine: '以下の音声認識テキストを自然な日本語に整形してください。意味を変えず、文法・句読点を修正してください。整形後のテキストのみを出力してください。\n\n',
  summarize: '以下の音声認識テキストの要点を簡潔にまとめてください。要約のみを出力してください。\n\n',
  polite: '以下の音声認識テキストをビジネス向けの丁寧語に変換してください。変換後のテキストのみを出力してください。\n\n'
}

export async function refineText(rawText: string, mode: string): Promise<string> {
  if (mode === 'raw') return rawText

  const apiKey = localStorage.getItem('groqApiKey')
  if (!apiKey) return rawText // キーがなければそのまま返す

  const model = localStorage.getItem('groqModel') || 'llama-3.3-70b-versatile'
  const prompt = (PROMPTS[mode] || PROMPTS.refine) + rawText

  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model,
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.3,
      max_tokens: 1024
    })
  })

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}))
    throw new Error(errorData.error?.message || `Groq APIエラー (${response.status})`)
  }

  const data = await response.json()
  return data.choices?.[0]?.message?.content?.trim() || rawText
}
