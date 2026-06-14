import React from 'react'

function Skeleton(){
  return (
    <div className="skeleton">
      <div className="s-line" style={{width:'60%'}}></div>
      <div className="s-line" style={{width:'80%'}}></div>
      <div className="s-line" style={{width:'40%'}}></div>
    </div>
  )
}

export default function AnalysisPanel({analysis, status}){
  return (
    <section className="panel right" aria-labelledby="analysis-heading">
      <div className="step">2</div>
      <h3 id="analysis-heading">Analysis Results</h3>

      {status === 'idle' && (
        <div className="result empty">
          <div className="icon">🤖</div>
          <h4>Ready to Analyze</h4>
          <p>Upload a recording or paste your notes, then click Analyze Meeting to get AI-powered insights.</p>
        </div>
      )}

      {status === 'processing' && (
        <div className="result">
          <Skeleton />
          <p className="muted">Analyzing — this may take a minute for long recordings.</p>
        </div>
      )}

      {status === 'done' && analysis && (
        <div className="analysis-results">
          <section className="card">
            <h4>Summary</h4>
            <p>{analysis.summary}</p>
          </section>

          <section className="card">
            <h4>Action Items</h4>
            <ul>
              {analysis.actionItems.map((a,i)=> (
                <li key={i}><strong>{a.assignee}</strong>: {a.text} <span className="meta">• {a.due}</span></li>
              ))}
            </ul>
          </section>

          <div className="row">
            <section className="card small">
              <h5>Decisions Made</h5>
              <ul>
                {analysis.decisions.map((d,i)=>(<li key={i}>{d}</li>))}
              </ul>
            </section>

            <section className="card small warning">
              <h5>Risks & Blockers</h5>
              <ul>
                {analysis.risks.map((r,i)=>(<li key={i}>{r}</li>))}
              </ul>
            </section>
          </div>
        </div>
      )}

      {status === 'error' && (
        <div role="alert" className="error">Analysis failed — please try again or contact support.</div>
      )}
    </section>
  )
}
