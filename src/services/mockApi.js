export async function analyzeMeeting(transcript, file){
  // Simulate upload + processing latency and simple analysis output
  await new Promise(r=>setTimeout(r, 1400 + Math.random()*1200))

  // Basic sanity: fail sometimes to simulate errors
  if(Math.random() < 0.06) throw new Error('service_unavailable')

  const summary = transcript ? (
    transcript.slice(0,400) + (transcript.length>400? '…':'' )
  ) : (file ? `Auto-transcribed summary for ${file.name}` : 'No content')

  const actionItems = [
    {assignee:'Sofia', text:'Send escalation email to client for payment gateway credentials', due:'Jun 13, 2026'},
    {assignee:'Kenji', text:'Send API documentation to Ingrid for dashboard screens', due:'Jun 14, 2026'},
  ]

  const decisions = [
    'Use calendar view as project objective and UI surface',
    'Split data between FileMaker Pro and MySQL for reporting'
  ]

  const risks = [
    'No specific owners assigned to critical integration tasks',
    'No deadlines established for deliverables'
  ]

  return { summary, actionItems, decisions, risks }
}
