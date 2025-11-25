import { styles } from "@/app/(tabs)";
import { getDB } from "@/functions/dbfunction";
import { useEffect, useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
    interface  item {
        id: number  ,
    name  :"" ,
    type :"" , 
    price : ""
}
             
export default function itemlist(){

    const [data,setdata]  = useState<item[]>([]);
async function setupAndInsertData() {
  const db = await getDB();
  const allProducts : item[] = await db.getAllAsync('SELECT * FROM item;');

  setdata(allProducts)
}
useEffect(()=>{
 setupAndInsertData()
},[setdata])
   async function deleteitem(item : number) {
                    
  const db = await getDB();
 await db.runAsync(
     `DELETE FROM item WHERE id = ?`,
      [item],
  )
setupAndInsertData()
}
    return(
        <View style = {styles.Maincontainer} >
            {data.map((item)=>{
                return(
    <View key={item.id} style = {style.buttonsection} >
             <TouchableOpacity style={styles.button} onPress={()=>{  } } >
             <Text style={styles.buttonText}> {item.name}</Text>
             </TouchableOpacity>
             <TouchableOpacity onPress={()=>{
                    deleteitem(item.id)
             }

             } >
      <Image
        style={style.image}
        source={{
          uri: 'https://wiki.vintagestory.at/images/8/8c/Delete.png?20220806193825',
        }}
      />
             </TouchableOpacity>
        </View>
                )
            })}
                       
        </View>
    )
}
const style = StyleSheet.create({
    buttonsection : {
        display : "flex" , 
        justifyContent : "space-around" ,
        alignItems : "center" ,
        flexDirection : "row",
        gap : 20
       
    } , 
      image: {
    width: 50,
    height: 50,
  },
})