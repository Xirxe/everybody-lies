import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
export function openRooms(file=':memory:'){
 const db=new DatabaseSync(file);
 if(!db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='rooms'").get())
  db.exec(readFileSync(new URL('./drizzle/0000_rooms.sql',import.meta.url),'utf8'));
 db.exec(readFileSync(new URL("./drizzle/0001_expiry.sql",import.meta.url),"utf8"));
 return {
  close(){db.close()},
  prepare(sql){
   const stmt=db.prepare(sql);
   return {bind(...args){return {first:()=>stmt.get(...args),run:()=>({meta:stmt.run(...args)})}}}
  },
  batch(list){
   db.exec('BEGIN');
   try{const rows=list.map(s=>s.run());db.exec('COMMIT');return rows}
   catch(error){db.exec('ROLLBACK');throw error}
  }
 }
}
