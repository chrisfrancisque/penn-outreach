/** @OnlyCurrentDoc */
function onOpen() {
  SpreadsheetApp.getUi().createMenu('Penn Outreach')
    .addItem('Open interview queue', 'openQueue').addToUi()
}
function openQueue() {
  const view = HtmlService.createHtmlOutputFromFile('queue').setWidth(950).setHeight(610)
  SpreadsheetApp.getUi().showModalDialog(view, 'Penn Outreach')
}
function tracker_() {
  const s = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Outreach')
  if (!s || s.getRange('A1').getDisplayValue() !== 'Name' ||
      !s.getRange('I1').getDisplayValue().startsWith('Your decision'))
    throw Error('Check Outreach headers first.')
  return s
}
function getQueue() {
  const s = tracker_()
  if (s.getLastRow() < 2) return []
  return s.getRange(2,1,s.getLastRow()-1,14).getDisplayValues().filter(r=>r[0])
}
function saveReview(row, decision) {
  if (!['Check history','Check inbox','Waiting','Approved','Sent','Skip','Do not contact'].includes(decision))
    throw Error('Unknown decision.')
  const lock = LockService.getDocumentLock()
  lock.waitLock(8000)
  try {
    const sheet = tracker_()
    const records = sheet.getRange(1,1,sheet.getLastRow(),14).getDisplayValues()
    const matches = records.map((r,i)=>i && r[0] && r[0]===row[0] && r[4]===row[4] ? i+1 : 0).filter(Boolean)
    if (matches.length!==1 || row[8]==='Do not contact' ||
        JSON.stringify(records[matches[0]-1])!==JSON.stringify(row))
      throw Error('Record changed, blocked or ambiguous. Refresh first.')
    const cell = sheet.getRange(matches[0],9)
    if (cell.getFormula()) throw Error('Protected formula.')
    if (row[8]!==decision) { cell.setValue(decision); SpreadsheetApp.flush() }
    if (cell.getDisplayValue()!==decision) throw Error('Check the saved decision in Sheets.')
    return getQueue()
  } finally { lock.releaseLock() }
}
