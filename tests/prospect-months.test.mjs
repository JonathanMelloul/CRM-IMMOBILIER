import test from 'node:test';
import assert from 'node:assert/strict';
import {prospectMonth,prospectMonths,monthLabel,validProspectMonth,defaultReceptionDate,receptionDatePayload} from '../src/lib/prospect-months.ts';

test('month folders separate years and keep missing or invalid reception dates unknown',()=>{
 const rows=[{id:'a',received_on:'2026-10-31'},{id:'b',received_on:'2027-01-01'},{id:'c',received_on:'2026-10-01'},
  {id:'d',received_on:null,created_at:'2027-01-01'},{id:'e',received_on:'2026-02-30'},{id:'f',received_on:'2026-13-01'}];
 assert.deepEqual(prospectMonths(rows),[['2027-01',1],['2026-10',2],['unknown',3]]);
 assert.deepEqual(rows.filter(r=>prospectMonth(r)==='2026-10').map(r=>r.id),['a','c']);
 assert.equal(rows.filter(r=>prospectMonth(r)==='2028-01').length,0);
 assert.deepEqual(prospectMonths([]),[]);
});

test('month labels include the year and remain stable across civil timezone boundaries',()=>{
 assert.equal(monthLabel('2026-10','fr'),'octobre 2026');
 assert.equal(monthLabel('2027-01','en'),'January 2027');
 assert.match(monthLabel('2027-01','he'),/2027/);
 assert.equal(prospectMonth({id:'leap',received_on:'2028-02-29'}),'2028-02');
});

test('month creation context validates years and months and defaults within the requested month',()=>{
 for(const month of ['2026-01','2028-02','2200-12'])assert.equal(validProspectMonth(month),true);
 for(const month of ['2026-13','2026-00','26-11','2026-1','all','unknown','1899-12','2201-01',['2026-11'],null])assert.equal(validProspectMonth(month),false);
 const now=new Date(2026,10,10,23,45);
 assert.equal(defaultReceptionDate('2026-11',now),'2026-11-10');
 assert.equal(defaultReceptionDate('2026-02',now),'2026-02-01');
 assert.equal(defaultReceptionDate(undefined,now),'2026-11-10');
 assert.equal(receptionDatePayload('2028-02-29'),'2028-02-29');
 for(const value of ['2027-02-29','2026-13-01','2026-02-30','',null])assert.throws(()=>receptionDatePayload(value),/date/);
});
