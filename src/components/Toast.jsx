import React from 'react'

export default function Toast({children, type='info'}){
  return (
    <div className={`toast ${type}`} role="status" aria-live="polite">{children}</div>
  )
}
