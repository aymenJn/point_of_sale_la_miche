import * as SQLite from "expo-sqlite";
import { doc, setDoc, Timestamp } from "firebase/firestore"; 

const DB_NAME = "the_southgate"; // Choose a descriptive name for your database file
let db: SQLite.SQLiteDatabase | null = null;

export async function getDB() {
  if (!db) {
    db = await SQLite.openDatabaseAsync(DB_NAME);  }
  return db;
}
export async function getdata (Table_Name : string , Colmunname : string,Condition : string) {
  const db = await getDB();

    const data  = await db.getAllAsync(`SELECT * FROM ${Table_Name}  WHERE  ${Colmunname} LIKE ?;`,Condition);
    return data
}
export async function Create_table(Table_Name : string ,Columlist  :string[]){
    const db = await getDB();

 await db.execAsync(`
    CREATE TABLE IF NOT EXISTS ${Table_Name} (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      ${Columlist.map((item)=>{
        console.log(item)
      return( `${item}`)})}
    );
  `).catch(err=>console.log(err));
}
export async function InsertType(value:string){
           const db = await getDB();
  
  if(value.length> 3) {
    
      await db.runAsync(
      'INSERT INTO types (value) VALUES (?);',
    value
    );
  }
}