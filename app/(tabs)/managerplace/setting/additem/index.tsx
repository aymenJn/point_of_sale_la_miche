import { styles } from "@/app/(tabs)";
import { getDB } from "@/functions/dbfunction";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
export default function additem ()  {
const [itemname, setitemname] = useState("")
const [itemtype, setitemtype] = useState("")
const [itemprice, setitemprice] = useState("")
const router = useRouter()
async function setupAndInsertData() {
  const db = await getDB();

  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS item (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      type TEXT NOT NULL,
       price TEXT NOT NULL
    );
  `);

  await db.runAsync(
    'INSERT INTO item (name,type,price) VALUES (?, ?,?);',
    itemname,
   itemtype,
    itemprice
  );

router.push("/managerplace/setting")
}

    return(
        <View style = {styles.Maincontainer} >
               <TextInput style = {styles.input}    placeholder='enter item name' 
                   onChangeText={(e) => (setitemname(e))}  />
                 <TextInput style = {styles.input}    placeholder='enter item type' 
                          onChangeText={(e) => (setitemtype(e))}  />
                <TextInput style = {styles.input}  keyboardType="numeric"  placeholder='enter price' 
                                 onChangeText={(e) => (setitemprice(e))}  />
                                        <TouchableOpacity style={styles.button} onPress={()=>{
                                    setupAndInsertData()

                                        } } >
                                 
                                   <Text style={styles.buttonText}> Log In</Text>
                                 </TouchableOpacity>
        </View>
    )
}