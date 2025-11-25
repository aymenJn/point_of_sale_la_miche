import * as SQLite from "expo-sqlite";

const DB_NAME = "the_southgate"; // Choose a descriptive name for your database file
let db: SQLite.SQLiteDatabase | null = null;

export async function getDB() {
  if (!db) {
    db = await SQLite.openDatabaseAsync(DB_NAME);
    console.log("connection succefully")
  }
  return db;
}