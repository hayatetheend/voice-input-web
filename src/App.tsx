import { useState } from 'react'
import { useVoiceInput } from './hooks/useVoiceInput'
import './styles/global.css'

const STATUS_ICONS = {
  idle: '🎙️',
  recording: '⏺️',
  transcribing: '⚙️',
  refining: '✨',
  done: '✅'
}

const STATUS_TEXT = {
  idle: 'ボタンを押すかスペースキーで録音開始',
  recording: '録音中... 話し終えたらボタンを離してください',
  transcribing: '文字起こし中...',
  refining: 'AI整形中...',
  done: 'クリップボードにコピーしました！'
}

export default function App() {
  const [showSettings, setShowSettings] = useState(false)
  const { status, result, error, startRecording, stopRecording } = useVoiceInput()

  const [whisperApiKey, setWhisperApiKey] = useState(localStorage.getItem('whisperApiKey') || '')
  const [groqApiKey, setGroqApiKey] = useState(localStorage.getItem('groqApiKey') || '')
  const [groqModel, setGroqModel] = useState(localStorage.getItem('groqModel') || 'llama-3.3-70b-versatile')
  const [refineMode, setRefineMode] = useState(localStorage.getItem('refineMode') || 'refine')

  const saveSettings = () => {
    localStorage.setItem('whisperApiKey', whisperApiKey)
    localStorage.setItem('groqApiKey', groqApiKey)
    localStorage.setItem('groqModel', groqModel)
    localStorage.setItem('refineMode', refineMode)
    setShowSettings(false)
  }

  return (
    <div className="container">
      <div className="header">
        <h1>Voice Input</h1>
        <button className="settings-btn" onClick={() => setShowSettings(!showSettings)}>
          ⚙️
        </button>
      </div>

      <div className={`status-card status-${status}`}>
        <div className="status-icon">{STATUS_ICONS[status]}</div>
        <div className="status-text">{STATUS_TEXT[status]}</div>
      </div>

      <button
        className="record-btn"
        onMouseDown={startRecording}
        onMouseUp={stopRecording}
        onTouchStart={startRecording}
        onTouchEnd={stopRecording}
        disabled={status !== 'idle' && status !== 'recording'}
      >
        {status === 'recording' ? '録音中' : '録音開始'}
      </button>

      {result && (
        <div className="result-box">
          <div className="result-label">最新の結果:</div>
          <div className="result-text">{result}</div>
        </div>
      )}

      {error && (
        <div className="error-toast">
          {error}
        </div>
      )}

      {showSettings && (
        <>
          <div className="modal-backdrop" onClick={() => setShowSettings(false)} />
          <div className="settings-modal">
            <h2>設定</h2>
            <div className="form-group">
              <label>Whisper API キー (OpenAI)</label>
              <input
                type="password"
                value={whisperApiKey}
                onChange={(e) => setWhisperApiKey(e.target.value)}
                placeholder="sk-..."
              />
            </div>
            <div className="form-group">
              <label>Groq API キー</label>
              <input
                type="password"
                value={groqApiKey}
                onChange={(e) => setGroqApiKey(e.target.value)}
                placeholder="gsk_..."
              />
              <small className="form-hint">無料で取得: console.groq.com</small>
            </div>
            <div className="form-group">
              <label>Groq モデル</label>
              <select value={groqModel} onChange={(e) => setGroqModel(e.target.value)}>
                <option value="llama-3.3-70b-versatile">Llama 3.3 70B (推奨)</option>
                <option value="llama-3.1-8b-instant">Llama 3.1 8B (高速)</option>
                <option value="gemma2-9b-it">Gemma 2 9B</option>
              </select>
            </div>
            <div className="form-group">
              <label>整形モード</label>
              <select value={refineMode} onChange={(e) => setRefineMode(e.target.value)}>
                <option value="raw">そのまま</option>
                <option value="refine">整形</option>
                <option value="summarize">要約</option>
                <option value="polite">丁寧語</option>
              </select>
            </div>
            <div className="button-group">
              <button onClick={saveSettings}>保存</button>
              <button className="cancel-btn" onClick={() => setShowSettings(false)}>
                キャンセル
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
