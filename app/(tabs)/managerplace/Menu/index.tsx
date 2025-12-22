import AppButton from '@/components/button';
import { getDB } from '@/functions/dbfunction';
import React, { useEffect, useState } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
    interface  item {
        id: number  ,
    name  :string ,
    type :string , 
    price : number
}
     interface SelectedProduct{
      name : string , 
      price : number , 
      quantity :number ,
      type : string
     }

     interface operation {
      selected : SelectedProduct[] ,
      somme : number ,
      data : string, 
      owner  : string ,
     }
export default function  Menu() {
    const [datamalfouf,setdatamalfouf]  = useState<item[]>([]);
      const [somme, setsomme] = useState<number>(0);
 const [historique, sethistorique] = useState(false);
    const [Operation , setoperation] = useState<operation>({owner:"aymen",data :"" ,selected:[],somme:0})
async function setupAndInsertData() {
  const db = await getDB();
  const malfouf : item[] = await db.getAllAsync('SELECT * FROM item  WHERE  type LIKE $intValue;',{ $intValue: "malfouf",});

  setdatamalfouf(malfouf)
}
useEffect(()=>{
 setupAndInsertData()
},[setdatamalfouf])
const Onclickitem = (product : item)=>{
  const localoperation =Operation.selected ; 
const Index = localoperation.findIndex(user => user.name === product.name);
const x = Number( product.price )+ Number(somme)
setsomme(x)
if(Index == -1){
  localoperation.push({name : product.name,type : product.type,price :product.price,quantity : 1})
setoperation(olddata=>({
  ...olddata ,
  selected : localoperation
}))
}
else {
localoperation[Index].quantity++ 
setoperation(olddata=>({
  ...olddata ,
  selected : localoperation
}))
}

}
const Deletitem = (product :SelectedProduct)=>{
  const localoperation =Operation.selected ; 
  const Index = localoperation.findIndex(user => user.name === product.name);
  setsomme(somme-product.price)
  if(product.quantity<=1){
localoperation.splice(Index, 1);
setoperation(olddata=>({
  ...olddata ,
  selected : localoperation
}))
  }
  else {
    localoperation[Index].quantity--
setoperation(olddata=>({
  ...olddata ,
  selected : localoperation
}))
  }

}
async function Print() {
    const db = await getDB();
 await db.execAsync(`
    CREATE TABLE IF NOT EXISTS sells (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      date TEXT NOT NULL,
      type TEXT NOT NULL,
       name TEXT NOT NULL ,
        price TEXT NOT NULL 
    );
  `);
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS operation (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      date TEXT NOT NULL,
      somme TEXT NOT NULL,
       owner TEXT NOT NULL 
    );
  `);
  if(somme == 0 && Operation.selected.length ==0){
    alert("now data")
  }
  else{
  setoperation(olddata=> ({
    ...olddata,
    selected : []
  }))
  setsomme(0)
const currentDate = new Date();
 const month = Number(currentDate.getMonth()) + Number(1) 
const datesaved =currentDate.getFullYear() + "-" + month + "-" + + currentDate.getHours() +"-" +currentDate.getMinutes() +"-"+currentDate.getSeconds() 
console.log(datesaved);
Operation.selected.map( async(item)=>{
   await db.runAsync(
    'INSERT INTO sells (date,name,type,price) VALUES (?, ?,?,?);',
    datesaved,
    item.name,
   item.type,
    item.price
  );
})

    await db.runAsync(
    'INSERT INTO operation (date,somme,owner) VALUES (?, ?,?);',
    datesaved,
   somme,
    Operation.owner
  );
  }

}

    return(
        <View  style = {styles.mancontainer}  >
          {historique&& <View>
            <Text > hello </Text> 
            </View>}
          <View  style = {styles.header} >

       
            <AppButton
              title="historique"
              textStyle={styles.name}
              onPress={() => sethistorique(!historique)} style={undefined}/>
            <Text style = {{textAlign : "center" , color : "white" , fontSize :50}}>
                WELCOME TO south gate
            </Text>
             </View>
            <View style  = {styles.handler}>
       
      
            <View style  = {styles.menulist}>
                
      
        { datamalfouf && datamalfouf.map((item)=>{
                return(
    <TouchableOpacity key={item.id} style={styles.card} onPress={()=> Onclickitem(item)}>
            <Image source={{ uri: "https://img.cuisineaz.com/660x495/2019/04/17/i146583-tacos-poulet-curry.webp"}} style={styles.image} />

      <View style={styles.detailsContainer}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.description}>{item.type}</Text>
        <Text style={styles.price}>${item.price}</Text>
      </View>
    </TouchableOpacity>
          
  
                )
            })}
       
         </View>
         <View style={[styles.cards, styles.elevation]}>

            {Operation.selected.map((item)=>{
              return(
                <View style = {styles.buttonhandler} key={item.name + item.type} >

         <AppButton
                    title={item.quantity}
                    onPress={() => Deletitem(item)} style={undefined} textStyle={styles.name}/>
         <AppButton
                    title={item.type[0] + " " + item.name}
                    onPress={() => Deletitem(item)} style={undefined} textStyle={styles.name}/>
                </View>
              )
            })}
                     <AppButton
              title={somme}
              textStyle={styles.name}
              onPress={() => alert("hhello")} style={undefined}/>
<AppButton
              title="done"
              textStyle={styles.name}
              onPress={() => Print()} style={undefined}/>
         </View>
               </View>
     </View>
    )

}

const styles = StyleSheet.create({
    mancontainer  :{
     color : "#E5E4E2",
    flex : 1 , 
    height : "100%" ,
    backgroundColor : "#36454F",
        paddingTop : 60, 
  display : "flex" ,
  flexDirection : "column"
    } ,
    header :{
      height : 80 ,
      width :"100%" ,
      display : "flex" , 
      flexDirection : "row" , 
      justifyContent : "flex-start",
      gap : 100 ,
      marginLeft : 30 
    },
    menulist : {
      display  : "flex" , 
        justifyContent : "flex-start",
        flexDirection :"row",
        width  : "70%",
        padding : 30
    } ,
    handler  :{
  display : "flex" ,
  flexDirection : "row",
  width : "100%" , 

  height :"100%"
    } ,
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 8,
    marginVertical: 8,
    marginHorizontal: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    overflow: 'hidden',
    width : "30%",
    height : 110 
  },
  image: {
    width: 100,
    height: 110,
    resizeMode: 'cover',
    padding  : 20,
  },
  detailsContainer: {
    flex: 1,
    padding: 12,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  description: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#e67e22', // Accent color
    marginTop: 8,
  },
  Selectedzone : {
    width  : "20%" , 
    height  :"100%" ,
    marginLeft  :"10%" ,
    marginTop : "5%",
      shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    overflow: 'hidden',
  },
    heading: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 13,
  },
  cards: {
    backgroundColor: 'white',
    borderRadius: 8,
    paddingVertical: 45,
    paddingHorizontal: 5,
    width: '15%',
    marginLeft : "14%", 
    marginRight : "5%",
    height : "85%"
  },
  elevation: {
    elevation: 20,
    shadowColor: '#52006A',
  },
  buttonhandler:{
    display : "flex" ,
    flexDirection : "row" , 
    justifyContent : "space-evenly"
  }
});