import { useState } from 'react'
import ReactMarkdown from 'react-markdown'
import './App.css'

function App() {
  const [markdown, setMarkdown] = useState('# Markdown Editor\n\n开始编写你的 Markdown 文档...\n\n## 功能特点\n\n- 左侧编辑\n- 右侧预览\n- 支持 .md 文件上传\n\n```js\nconsole.log("Hello, Markdown!");\n```')

  const handleFileUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        setMarkdown(event.target.result)
      }
      reader.readAsText(file)
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>📝 Markdown Editor</h1>
        <label className="upload-btn">
          <input
            type="file"
            accept=".md,.markdown"
            onChange={handleFileUpload}
            style={{ display: 'none' }}
          />
          📁 上传 MD 文件
        </label>
      </header>

      <main className="editor-container">
        <div className="editor-pane">
          <div className="pane-header">编辑器</div>
          <textarea
            className="markdown-input"
            value={markdown}
            onChange={(e) => setMarkdown(e.target.value)}
            placeholder="在此输入 Markdown 内容..."
          />
        </div>

        <div className="preview-pane">
          <div className="pane-header">预览</div>
          <div className="markdown-preview">
            <ReactMarkdown>{markdown}</ReactMarkdown>
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
