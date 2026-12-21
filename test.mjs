import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const html=readFileSync('history.html','utf8')
const {historyRows,encode,parse}=Function(html.split('<script>')[1].split('</script>')[0]+';return {historyRows,encode,parse}')()
const csv='\uFEFFCONVERSATION ID,FROM,TO,DATE,CONTENT\r\n1,Me,A,2026-01-01,"Hi,\nMCIT ""survey"""\r\n1,A,Me,2026-01-02,No thanks\n2,Me,B,2026-01-04,Off topic\n3,Me,C,2026-01-05,MAS-CS\n4,Me,"A, B",2026-01-02,MCIT\n5,D,Me,2026-01-01,MCIT'
const result=historyRows(csv,'me, myself')
assert.equal(result.length,2)
assert.equal(result[0][0],'C')
assert.equal(result[1][4],'Do not contact')
assert.equal(result[1][3],1)
assert.ok(!encode(result).includes('No thanks'))
assert.equal(parse(encode([['=1+1']]))[0][0],"'=1+1")
assert.throws(()=>historyRows(csv,'wrong name'))
assert.throws(()=>historyRows('wrong file','me'))
console.log('8 checks passed')
const page=readFileSync('index.html','utf8')
const app=Function(page.split('<script>')[1].split('</script>')[0]+';return {clean,seed,parse,encode,message,safeLink,readiness}')()
const people=app.clean(app.parse(app.encode(app.seed)))
assert.equal(people.length,4)
assert.equal(app.message(people[1]),people[1][7])
assert.equal(app.safeLink('javascript:alert(1)'),'')
assert.throws(()=>app.clean([['From','Content']]))
people[0][8]='Do not contact'
assert.equal(app.message(people[0]),'')
console.log('5 dashboard checks passed')

const row=['Example','Review','MCIT','Review','https://example.org','','Draft','','Check history','','','','','']
let records=[['Name'],row],writes=0
const sheet={
  getLastRow:()=>records.length,
  getRange:(i,col)=>({
    getDisplayValues:()=>records.slice(i-1).map(r=>r.slice()),
    getDisplayValue:()=>i==='A1'?'Name':i==='I1'?'Your decision':records[i-1][col-1],
    getFormula:()=>'',
    setValue:v=>{assert.equal(col,9);records[i-1][col-1]=v;writes++}
  })
}
const api=Function('SpreadsheetApp','LockService',readFileSync('queue.gs','utf8')+';return {getQueue,saveReview}')(
 {getActiveSpreadsheet:()=>({getSheetByName:n=>n==='Outreach'?sheet:null}),flush(){}},
 {getDocumentLock:()=>({waitLock(){},releaseLock(){}})})
const original=api.getQueue()[0]
assert.equal(api.saveReview(original,'Approved')[0][8],'Approved')
assert.throws(()=>api.saveReview(original,'Sent'))
assert.throws(()=>api.saveReview(row,'=INVALID'))
records.push(row.slice())
assert.throws(()=>api.saveReview(row,'Sent'))
records.pop()
row[8]='Do not contact'
assert.throws(()=>api.saveReview(row,'Approved'))
assert.equal(writes,1)
Function(readFileSync('queue.html','utf8').split('<script>')[1].split('</script>')[0])
console.log('Sheet decision and conflict checks passed. Gmail requires separate live validation.')
const sample=row.slice()
const step=(i,v,expected)=>{sample[i]=v;assert.equal(app.readiness(sample,[sample]),expected)}
step(8,'Approved','Verify email')
step(9,'tester@example.org','Verify email')
step(10,'https://example.org','Check history')
step(11,'Blocked','Check history')
step(11,'Cleared','Pending Gmail checks')
assert.equal(app.readiness(sample,[sample,sample.slice()]),'Duplicate address')
step(5,'2026-12-21','Check prior activity')
step(12,'existing','Draft recorded')
console.log('8 readiness checks passed')
