import React, {useState, useCallback} from 'react'
import UploadPanel from './components/UploadPanel'
import AnalysisPanel from './components/AnalysisPanel'
import Toast from './components/Toast'
import { analyzeMeeting as mockAnalyze } from './services/mockApi'

export default function App(){
  const [status, setStatus] = useState('idle') // idle | processing | done | error
  const [analysis, setAnalysis] = useState(null)
  const [toast, setToast] = useState(null)

  const showToast = useCallback((msg, type='info')=>{
    setToast({msg,type})
    setTimeout(()=>setToast(null), 5000)
  },[])

  async function handleAnalyze({transcript, file}){
    if(!transcript && !file){
      showToast('Please provide a transcript or upload a recording','error')
      return
    }

    setStatus('processing')
    setAnalysis(null)
    try{
      const result = await mockAnalyze(transcript, file)
      setAnalysis(result)
      setStatus('done')
      showToast('Analysis complete','success')
    }catch(err){
      console.error(err)
      setStatus('error')
      showToast('Analysis failed. Try again later','error')
    }
  }

  return (
    <div className="app">
      <header className="hero">
        <div className="logo">Lumio</div>
        <h1>Your meetings. <span>Instantly understood.</span></h1>
        <p>Drop a recording or paste notes — Lumio extracts every insight, action, and risk in seconds.</p>
      </header>

      <main className="container">
        <UploadPanel onAnalyze={handleAnalyze} processing={status==='processing'} />
        <AnalysisPanel analysis={analysis} status={status} />
      </main>

      {toast && <Toast type={toast.type}>{toast.msg}</Toast>}
    </div>
  )
}
