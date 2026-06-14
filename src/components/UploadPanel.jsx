import React, {useState, useRef, useCallback} from 'react'

const MAX_FILE_SIZE = 30 * 1024 * 1024 // 30MB
const ALLOWED_TYPES = ['audio/mpeg','audio/wav','audio/mp4','video/mp4']

export default function UploadPanel({onAnalyze, processing}){
  const [text, setText] = useState('')
  const [file, setFile] = useState(null)
  const [error, setError] = useState(null)
  const inputRef = useRef(null)

  const validateFile = useCallback((f)=>{
    if(!f) return 'No file selected'
    if(f.size > MAX_FILE_SIZE) return `File too large (max ${MAX_FILE_SIZE/1024/1024} MB)`
    if(ALLOWED_TYPES.length && !ALLOWED_TYPES.includes(f.type)) return 'Unsupported file type'
    return null
  },[])

  function onFileChange(e){
    setError(null)
    const f = e.target.files?.[0]
    const v = validateFile(f)
    if(v){ setError(v); setFile(null); return }
    setFile(f)
  }

  function onDrop(e){
    e.preventDefault()
    setError(null)
    const f = e.dataTransfer.files?.[0]
    const v = validateFile(f)
    if(v){ setError(v); setFile(null); return }
    setFile(f)
  }

  function onDragOver(e){ e.preventDefault() }

  function triggerAnalyze(){
    setError(null)
    try{
      onAnalyze({transcript: text.trim(), file})
    }catch(err){
      setError('Failed to start analysis')
    }
  }

  return (
    <section className="panel left" aria-labelledby="input-heading">
      <div className="step">1</div>
      <h3 id="input-heading">Input Your Meeting</h3>

      <div className="file-box" onDrop={onDrop} onDragOver={onDragOver}>
        <input ref={inputRef} id="file" type="file" aria-label="Upload meeting recording" onChange={onFileChange} />
        <label htmlFor="file">{file ? `${file.name} · ${Math.round(file.size/1024)} KB` : 'Drop file here or browse'}</label>
        <small className="muted">Supported: MP3, WAV, MP4 — max 30MB</small>
      </div>

      <textarea aria-label="Meeting transcript or notes" placeholder="Paste your transcript or notes here..." value={text} onChange={e=>setText(e.target.value)} />

      {error && <div role="alert" className="error">{error}</div>}

      <div className="actions">
        <button className="primary" onClick={triggerAnalyze} disabled={processing}>{processing? 'Analyzing…' : 'Analyze Meeting'}</button>
        <button className="secondary" onClick={()=>{ setText(''); setFile(null); setError(null)}} disabled={processing}>Reset</button>
      </div>
    </section>
  )
}
