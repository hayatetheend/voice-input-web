# Voice Input - 音声入力ツール

ウェブブラウザで動作する音声入力ツールです。Whisper APIで文字起こし、Ollama（ローカルLLM）で整形して、クリップボードにコピーします。

## ✨ 特徴

- 🎙️ **Push-to-Talk方式**: ボタン/スペースキー押下中に録音
- 🌐 **ウェブで動作**: ブラウザがあればどこでも使用可能
- 🔒 **プライバシー重視**: Ollama（ローカルLLM）で無料整形
- 📋 **クリップボード自動コピー**: 整形後のテキストを自動コピー
- ⚙️ **カスタマイズ可能**: 整形モード（整形/要約/丁寧語）を選択

## 📋 必要なもの

### 必須
- **Node.js 18+**
- **Ollama**: ローカルLLMエンジン
  - インストール: https://ollama.ai/
  - モデル準備: `ollama pull llama3.2`
- **Whisper APIキー**: OpenAI
  - 取得: https://platform.openai.com/api-keys
  - 料金: $0.006/分

### オプション
- **マイク**: 音声入力用

## 🚀 セットアップ

### 1. 依存関係インストール

```bash
npm install
```

### 2. Ollama起動

別ターミナルで:

```bash
ollama serve
```

モデル確認:

```bash
ollama list
# llama3.2 が必要
```

### 3. 開発サーバー起動

```bash
npm run dev
```

ブラウザで `http://localhost:5173` を開く

## 🎯 使い方

### 初回設定

1. ⚙️ボタンをクリック
2. Whisper APIキー（`sk-...`）を入力
3. Ollama URL確認（`http://localhost:11434`）
4. Ollama モデル確認（`llama3.2`）
5. 整形モードを選択（「整形」推奨）
6. 保存

### 音声入力

#### 方法1: ボタン
1. 大きな録音ボタンをマウスダウン
2. マイクに向かって話す
3. マウスアップで録音終了

#### 方法2: スペースキー
1. スペースキーを押し続ける
2. 話す
3. スペースキーを離す

### 処理の流れ

1. 🎙️ **録音中**: マイクから音声を録音
2. ⚙️ **文字起こし中**: Whisper APIで音声→テキスト変換
3. ✨ **AI整形中**: Ollama（ローカルLLM）で整形
4. ✅ **完了**: クリップボードにコピー済み

結果は画面に表示され、Ctrl+Vで貼り付け可能。

## 🎨 整形モード

| モード | 説明 | 使用例 |
|--------|------|--------|
| **そのまま** | Whisper出力をそのまま使用 | 高精度な文字起こしが必要な場合 |
| **整形** | 自然な日本語に整形（文法・句読点修正） | 日常的な入力 |
| **要約** | 長い発話を簡潔に要約 | 会議メモ、長い説明 |
| **丁寧語** | ビジネス向けの丁寧語に変換 | メール、ビジネス文書 |

## 🛠️ トラブルシューティング

### マイクが使えない

- ブラウザの設定でマイクを許可
- `chrome://settings/content/microphone` で確認（Chrome）

### Ollama接続エラー

```bash
# Ollamaが起動しているか確認
ollama serve

# モデルがインストールされているか確認
ollama list
ollama pull llama3.2
```

### Whisper APIエラー

- APIキーが正しいか確認（`sk-`で始まる）
- OpenAIアカウントに残高があるか確認
- https://platform.openai.com/usage で使用状況を確認

## 📁 プロジェクト構造

```
voice-input-web/
├── src/
│   ├── lib/
│   │   ├── audioRecorder.ts    # Web Audio API録音
│   │   ├── whisperApi.ts       # Whisper API連携
│   │   └── ollamaApi.ts        # Ollama連携
│   ├── hooks/
│   │   └── useVoiceInput.ts    # 録音→整形の全フロー
│   ├── styles/
│   │   └── global.css          # グローバルスタイル
│   ├── App.tsx                 # メインUIコンポーネント
│   └── main.tsx                # Reactエントリーポイント
├── index.html
├── package.json
└── vite.config.ts
```

## 🔮 今後の拡張（Phase 2: Tauri版）

- **グローバルホットキー**: F11等のキーで他のアプリからでも起動可能
- **自動貼り付け**: Ctrl+V不要で直接アクティブウィンドウに入力
- **ネイティブアプリ**: タスクバーに常駐

## 📄 ライセンス

MIT

## 🙏 クレジット

- **VoiceForge**: 元となったElectron版プロジェクト
- **Whisper API**: OpenAI
- **Ollama**: ローカルLLMエンジン
- **Vite**: 高速ビルドツール
- **React**: UIフレームワーク
