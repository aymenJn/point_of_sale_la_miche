import { ButtonsvalueMenu } from '@/data/managerdata';
import { getdata, getDB } from '@/functions/dbfunction';
import { firestoredb } from '@/functions/firebase';
import { printSampleReceipt } from '@/functions/printer';
import { item, operation, SelectedProduct } from '@/interface/interfaces';
import { collection, getDocs, query } from "firebase/firestore";
import React, { useEffect, useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SelectList } from 'react-native-dropdown-select-list';

export default function  Menu() {
  /****************************** use State declartion */
    const [datamalfouf,setdatamalfouf]  = useState<item[]>([]);// malfouf list
      const [somme, setsomme] = useState<number>(0); // operation somme 
            const [Loclalsomme, setLocalsomme] = useState<number>(0); // operation somme 
 const [historique, sethistorique] = useState(false);//historique toggle on/off
    const [Operation , setoperation] = useState<operation>({owner:"aymen",date :"" ,selected:[],somme:0}) //operation list 
  const [data,setdata]  = useState<operation[]>([]);// operation list 
    const [ticket,setticket]  = useState(0);// ticket number
const [updatemode,setupdatemode] = useState(false)
  const [Updatedata,Updatesetdata]  = useState<operation[]>([{owner:"aymen",date :"" ,selected:[],somme:0}]);// operation list 
const [time, settime]  = useState()
const [catigore,setcatgore] = useState("malfouf")
const [Setting,setSetting] = useState(false)
const [Type ,setType] = useState({})
const [Selectedoption  , setSelectedoption] = useState("")
const [TypeLIST ,setTypelIST] =useState<string[]>([]); 
const [Charge , setCharge] = useState()
const [localday , setlocalday] = useState()
   /********************************* function list     */
   useEffect(()=>{ // data call
GetData("malfouf")
CreateTabels()

},[])
async function CreateTabels(){
 const db = await getDB();
   await db.execAsync(`
    CREATE TABLE IF NOT EXISTS days (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      date TEXT NOT NULL,
      somme TEXT NOT NULL,
       tickets TEXT NOT NULL ,
        charge TEXT NOT NULL 
    );
  `);
 await db.execAsync(`
    CREATE TABLE IF NOT EXISTS aymen1 (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      datej TEXT NOT NULL,
      dateh TEXT NOT NULL,
      type TEXT NOT NULL,
       name TEXT NOT NULL ,
        price TEXT NOT NULL ,
        quantity TEXT NOT NULL 
    );
  `);
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS oper (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
       datej TEXT NOT NULL,
      dateh TEXT NOT NULL,
      somme TEXT NOT NULL,
       owner TEXT NOT NULL ,
       ticket TEXT NOT NULL
    );
  `);
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS types (
      key INTEGER PRIMARY KEY AUTOINCREMENT,
       value TEXT NOT NULL
    );
  `);

}
  
async function GetData(type  : string) {  // get data from db 
   const db = await getDB();
    const data  = await db.getAllAsync(`SELECT * FROM types ;`);
setTypelIST(data)
const q = query(collection(firestoredb, "users"));

const querySnapshot = await getDocs(q);
querySnapshot.forEach((doc) => {
  // doc.data() is never undefined for query doc snapshots
  console.log(doc.id, " => ", doc.data());
});
    const currentDate = new Date();
 const month = Number(currentDate.getMonth()) + Number(1) 
 const currentDay = new Date().getDate()
 const datej = {year:currentDate.getFullYear() ,month :month ,day : currentDay}
 const jsonString = JSON.stringify(datej);
await getdata("item","type",type).then( async(data:item[])=>{

     setdatamalfouf(data)
  
  });
settime(datej.day + "/" +datej.month)
     const allProducts  = await getdata("oper","datej",jsonString);
  setdata( allProducts)
   const day  = await getdata("days","date",jsonString);
   setlocalday(day)
   if (day.length == 0) {
    await db.runAsync(
    'INSERT INTO days (date,tickets,somme,charge) VALUES (?, ?, ?,?);',
    jsonString,
    "0",
   "0",
   "0"
  );
   }
   else {
setsomme(day[0].somme)
setticket(day[0].tickets)
setCharge(day[0].charge)
   }

  
}
const Onclickitem = (product : item)=>{ // product clicked and add to ordering list 
  const localoperation =Operation.selected ; 
  const malfouflist = datamalfouf 
const Index = localoperation.findIndex(user => user.name === product.name);

const x = Number( product.price )+ Number(Loclalsomme)
setLocalsomme(x)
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
console.log(localoperation)
}
const Deletitem = (product :SelectedProduct)=>{ // product clicked and removed to ordering list 
  const localoperation =Operation.selected ; 
  const Index = localoperation.findIndex(user => user.name === product.name);
 
  if(product.quantity<=0){
localoperation[Index].quantity = 0
setoperation(olddata=>({
  ...olddata ,
  selected : localoperation
}))
  }
  else if (product.quantity >=1) {
     setLocalsomme(Loclalsomme-product.price)
    localoperation[Index].quantity--
setoperation(olddata=>({
  ...olddata ,
  selected : localoperation
}))}}
async function Print() {                                         // click done button
      const db = await getDB();
      const currentDate = new Date();
 const month = Number(currentDate.getMonth()) + Number(1) 
 const currentDay = new Date().getDate() 
 const datej = {year:currentDate.getFullYear() ,month :month ,day : currentDay}
 const dateh = {hour : currentDate.getHours() , minute : currentDate.getMinutes(), seconds : currentDate.getSeconds() }
 const datesavedj = JSON.stringify(datej);
  const datesavedh = JSON.stringify(dateh);
if(updatemode){                                                 //update mode start
            if(Loclalsomme == 0 ){
                const query = 'UPDATE days SET somme = ? WHERE date = ?';
                    let total = Math.abs(Updatedata.somme - somme) 

    const params = [ total, datesavedj];
        await db.runAsync(query, params);

GetData("malfouf")
            await db.runAsync(
              
            `DELETE FROM oper WHERE id = ?`,
              [Updatedata.id], )
  }
else {
 let query = 'UPDATE oper SET somme = ? WHERE id = ?';
    let params = [Loclalsomme,Updatedata.id];
    await db.runAsync(query, params);
    Operation.selected.map((product)=>{
      const query = 'UPDATE aymen1 SET quantity = ? WHERE id = ?';
    const params = [product.quantity,product.id];
      db.runAsync(query, params);
    })
    let total = Math.abs(Loclalsomme- Updatedata.somme ) 
          query = 'UPDATE days SET  somme = ? WHERE date = ?';
          console.log(total)
     params = [ total, datesavedj];
        await db.runAsync(query, params);  
}
  setupdatemode(!updatemode)
}                                             // update mode end
else {
  if(somme == 0 && Operation.selected.length ==0){
    alert("no data")
  }
  else{

        const query = 'UPDATE days SET somme = ?, tickets = ? WHERE date = ?';
        const total = Number(somme) + Number(Loclalsomme)
        const ticke = Number(ticket) +1
        setticket(ticke)
    const params = [total, ticke, datesavedj];
    // Execute the SQL update query
    await db.runAsync(query, params);
    printSampleReceipt(ticket,Loclalsomme,Operation.selected)
Operation.selected.map( async(item)=>{
   await db.runAsync(
    'INSERT INTO aymen1 (datej,dateh,name,type,price,quantity) VALUES (?,?,?,?,?,?);',
    datesavedj,
    datesavedh,
    item.name,
   item.type,
    item.price,
    item.quantity
  );
})

    await db.runAsync(
    'INSERT INTO oper (datej,dateh,somme,owner,ticket) VALUES (?, ?, ?,?,?);',
    datesavedj,
    datesavedh,
   Loclalsomme,
    Operation.owner,
    ticket
  );
  }}
  GetData(catigore)
    setoperation(olddata=> ({
    ...olddata,
    selected : []
  }))
  setLocalsomme (0)
}
   async function deleteitem(item ) {
  const db = await getDB();
  const currentDate = new Date();
 const month = Number(currentDate.getMonth()) + Number(1) 
 const currentDay = new Date().getDate() 
 const datej = {year:currentDate.getFullYear() ,month :month ,day : currentDay}
 const dateh = {hour : currentDate.getHours() , minute : currentDate.getMinutes(), seconds : currentDate.getSeconds() }
 const datesavedj = JSON.stringify(datej);
        const query = 'UPDATE days SET somme = ?, tickets = ? WHERE date = ?';
        const total = Number(somme) - Number(item.somme)
      
        const ticke = Number(ticket) +1
        setticket(ticke)
    const params = [total, ticke, datesavedj];

    // Execute the SQL update query
    await db.runAsync(query, params);
 await db.runAsync(
     `DELETE FROM oper WHERE id = ?`,
      [item.id],
  )
GetData(catigore)
}
async function getsells (item){
 
  setupdatemode(!updatemode)
  Updatesetdata(item)
    const db = await getDB();
    const localdata : SelectedProduct[] = await db.getAllAsync('SELECT * FROM aymen1 WHERE dateh LIKE ? AND  datej LIKE ?;',item.dateh,item.datej);
        const oldsomme : string[] = await db.getAllAsync('SELECT somme FROM oper WHERE dateh LIKE ? AND  datej LIKE ?;',item.dateh,item.datej);
        setoperation(oldoperation=>({
                              ...oldoperation,
                              selected:localdata
                            })
                            )
                          
Updatesetdata(oldoperation=>({
                              ...oldoperation,
                              selected:localdata
                            })
                            )
                            setLocalsomme(Number(oldsomme[0].somme))}
  
      async function AjouteProudct(){
                  const db = await getDB();
          if(Type.produit.length > 3 && Type.prix.length > 1  && Type.selectedtype.length > 1){
              await db.runAsync(
    'INSERT INTO item (name,type,price) VALUES (?, ?,?);',
    Type.produit,
   Type.selectedtype,
    Type.prix
  );
  setSetting(!Setting)
  GetData("malfouf")
          }
      }                        
  async function Addtype () {
          const db = await getDB();

if(Type.type.length> 3) {
  
    await db.runAsync(
    'INSERT INTO types (value) VALUES (?);',
  Type.type
  );
}
GetData("malfouf")
  }
  async function AjouteCharge() {
      const db = await getDB();
  const currentDate = new Date();
 const month = Number(currentDate.getMonth()) + Number(1) 
 const currentDay = new Date().getDate() 
 const datej = {year:currentDate.getFullYear() ,month :month ,day : currentDay}
 const dateh = {hour : currentDate.getHours() , minute : currentDate.getMinutes(), seconds : currentDate.getSeconds() }
 const datesavedj = JSON.stringify(datej);
  const query = 'UPDATE days SET charge = ?WHERE date = ?';
        const total = Number(Charge)+ Number(Type.prixcharge)
    const params = [total, datesavedj];
GetData("malfouf")

    // Execute the SQL update query
    await db.runAsync(query, params);
    setSetting(!Setting)
  }
async function Miseazero (){
   const db = await getDB();
  const currentDate = new Date();
 const month = Number(currentDate.getMonth()) + Number(1) 
 const currentDay = new Date().getDate() 
 const datej = {year:currentDate.getFullYear() ,month :month ,day : currentDay}
 const dateh = {hour : currentDate.getHours() , minute : currentDate.getMinutes(), seconds : currentDate.getSeconds() }
 const datesavedj = JSON.stringify(datej);
  const query = 'UPDATE days SET charge = ? , somme = ? WHERE date = ?';
        const total = Number(Charge)+ Number(Type.prixcharge)
    const params = ["0" , "0", datesavedj];
GetData("malfouf")
    // Execute the SQL update query
    await db.runAsync(query, params);
    setSetting(!Setting)
}
                            return(


<View style = {styles.Maincontaniner} >
  <View style = {styles.header}>
<TouchableOpacity  onPress={()=>{
    if(historique){
  sethistorique(!historique) 
  }
  setSetting(!Setting) 
}}  >
  <Image
                      style={styles.imageleft}
                      source={require('./setting.png')}
                    />
  </TouchableOpacity>
 <TouchableOpacity onPress={()=>{
  
  if(Setting){
  setSetting(!Setting) 

  }
sethistorique(!historique)
}}>
   <Image 
                      style={styles.imageright}
                      source={ require('./clock.png')}
                    />
 </TouchableOpacity>
                   
  </View>
  
<View style = {styles.body} >
{
  historique ? 
 

     
<View style = {{width  :"100%" , paddingBottom : 100 , display : 'flex', justifyContent: "center", alignItems : "center" }}>
       <ScrollView >
            {
              data.map((item)=>{
                              return(
                  <View key={item.id} style = {{width :300}} >
                           <TouchableOpacity style =  {styles.historiqueitem}  onPress={()=>{ sethistorique(!historique)
                           getsells (item)
                          
                            } } >
                           <Text > {item.ticket}</Text>
                           </TouchableOpacity>
                      
                      </View>
                              )
                          })
            }   
              </ScrollView>  
            </View>     
           
            :  Setting && <View style = {{width :"100%"}} >

             <View style = {{display  : "flex" , flexDirection : "row" ,justifyContent : "space-around"}} >
                                
                             {ButtonsvalueMenu.map((item)=>{
                              return(
                                 <TouchableOpacity style={styles.ButtonOption }  key={item.id} onPress={()=> setSelectedoption(item.title)}>
                                              <Text style = {{color: "white" , fontSize :20}} > {item.title} </Text>
                                            </TouchableOpacity>
                              )
                             })}</View>
                             <View style = {styles.OptionDisplay}> 
                                {Selectedoption =="financial" ? <View  style  = {{width  :  "100%" , display  : "flex" , flexDirection  : "row" , justifyContent : "center" , alignItems: "center" , gap : 30}}> 
                                  <View  style  = {{width  :  "45%" , display  : "flex" , flexDirection  : "column" , justifyContent : "center" , alignItems: "center" , gap : 30}}> 

                                     <Text style={{color : "white",fontSize :22}} >  ajoute charge </Text>
                              
                                    <TextInput placeholder='entre cause' style = {styles.Input} onChangeText={(e)=>setType((olddata)=>({
                                    ...olddata,
                                    causecharge  : e
                                   }))}  />
                                   <TextInput placeholder='entre montant' style = {styles.Input} onChangeText={(e)=>setType((olddata)=>({
                                    ...olddata,
                                    prixcharge  : e
                                   }))}  />
                                        
        <TouchableOpacity style =  {styles.historiqueitem}  
                               onPress={()=> AjouteCharge()}
                               >
                           <Text style={{color : "white",fontSize :22}} > Ajoute</Text>
                           </TouchableOpacity>
      

                                  </View>
                                                                <View  style  = {{width  :  "45%" , display  : "flex" , flexDirection  : "column" , justifyContent : "center" , alignItems: "center" , gap : 30}}> 
                                   <Text style={{color : "white",fontSize :22}}> ressutte  {localday[0].somme} </Text>
                                    <Text style={{color : "white",fontSize :22}}> charge  {localday[0].charge} </Text>
                                     <TouchableOpacity style =  {styles.historiqueitem}  
                               onPress={()=> Miseazero()}
                               >
                           <Text style={{color : "white",fontSize :22}} > mise a zero</Text>
                           </TouchableOpacity>
                                   </View>
                                  </View>  



                                  : 
                                Selectedoption == "stock" ? <View  style  = {{width  :  "100%" , display  : "flex" , flexDirection  : "row"}} >    <View style = {styles.Addtype} >
                                  <Text style={{color : "white",fontSize :22}} >  Add type </Text>
                                   <TextInput placeholder='entre type' style = {styles.Input} onChangeText={(e)=>setType((olddata)=>({
                                    ...olddata,
                                    type  : e
                                   }))} />
                              
                               <TouchableOpacity style =  {styles.historiqueitem}  onPress={()=>{
                                Addtype()
                               }} >
                           <Text style={{color : "white",fontSize :22}} > Ajoute</Text>
                           </TouchableOpacity>
                                </View>
                                <View style = {styles.Addtype} > 
                                  <Text style={{color : "white",fontSize :22}} >  ajoute produit </Text>
                                    <TextInput placeholder='entre type' style = {styles.Input} onChangeText={(e)=>setType((olddata)=>({
                                    ...olddata,
                                    produit  : e
                                   }))}  />
                                   <TextInput placeholder='entre prix' style = {styles.Input} onChangeText={(e)=>setType((olddata)=>({
                                    ...olddata,
                                    prix  : e
                                   }))}  />
                                                         <SelectList
        setSelected={(val) => setType((olddata)=>({
          ...olddata,
          selectedtype  : val
        }))}
        data={TypeLIST}
        save="value" // or "key"
        placeholder="Select a type"
        searchPlaceholder="Search countries"
      />
        <TouchableOpacity style =  {styles.historiqueitem}  
                               onPress={()=> AjouteProudct()}
                               >
                           <Text style={{color : "white",fontSize :22}} > Ajoute</Text>
                           </TouchableOpacity>
      
                                  </View>
                                </View>
                                :
                                <View> <Text> not foound </Text> </View>}
                              </View>

            </View>
}
  

<View  style = {styles.Main} >
<View style = {styles.MenuOptions} >
 <TouchableOpacity style = {styles.ButtonOption} onPress={()=>{setcatgore("malfouf")
  GetData("malfouf")
  }
 }  > 
      <Text style={{color : "white",fontSize :20}} > malfouf</Text>
   </TouchableOpacity>
    <TouchableOpacity style = {styles.ButtonOption} onPress={()=>{setcatgore("chapati")
  GetData("chapati")
  }}  > 
      <Text style={{color : "white",fontSize :20}} > chapati</Text>
   </TouchableOpacity>
    <TouchableOpacity style = {styles.ButtonOption} onPress={()=>{setcatgore("sandwich")
  GetData("sandwich")
  }}  > 
      <Text style={{color : "white",fontSize :20}} > sandwich</Text>
   </TouchableOpacity>
  <TouchableOpacity style = {styles.ButtonOption}  onPress={()=>setcatgore("supplment")}  > 
      <Text style={{color : "white",fontSize :20}} > supplment</Text>
   </TouchableOpacity>
</View>
<View  style = {styles.ProductList}>
   { datamalfouf && datamalfouf.map((item)=>{
                return(
    <TouchableOpacity key={item.id} style = {styles.product} onPress={()=> Onclickitem(item)}>
            <Image source={{ uri: "https://img.cuisineaz.com/660x495/2019/04/17/i146583-tacos-poulet-curry.webp"}} style={styles.image} />

      <View >
        <Text >{item.name}</Text>
        <Text >{item.type}</Text>
        <Text >${item.price}</Text>
      </View>
    </TouchableOpacity>
          
  
                )
            })}
</View>
</View>
<View style= {styles.OrderListHandler} >
            <Image  source={require('./letterimge.jpg')}  style={styles.imagehandler} />
       <View style = {styles.contentoder} >
        <Text style = {{textAlign : "center",fontSize : 30}}> La miche</Text>
        <Text style = {{textAlign : "center"}} >
          {time}
        </Text>
        <View style = {styles.facturedetail}>
  {Operation.selected.map((product)=>{
          return(
            <View key={product.name + product.type} style = {styles.detailhandler} >
              <TouchableOpacity onPress={()=>Deletitem(product)} >
              <Image  source={require('./sub.png')}  style={{width : 20 , height : 20}} />
              </TouchableOpacity>
              <Text style ={{fontSize :18}} >{product.quantity} {product.type[0]} {product.name}</Text>
              <Text style ={{fontSize :18}} > {product.quantity * product.price}</Text>
            </View>
          )
        })}
        </View>
        <View  >
      <Text style ={{fontSize :18 , textAlign : "center"}}  > a payer    {Loclalsomme} </Text>

        </View>
   <TouchableOpacity style = {styles.confirmebutton} onPress={() => Print()}   > 
      <Text style={{color : "black",fontSize :18, textAlign : "center"}} > confirme</Text>
   </TouchableOpacity>
       </View>
</View>

</View>
</View>
    )

}

const styles = StyleSheet.create({
 Maincontaniner :{
    color : "#E5E4E2",
    flex : 1 , 
    height : "100%" ,
    backgroundColor : "#36454F",
    display : "flex" ,
    justifyContent : "flex-start" , 
    alignItems : "center",

 } ,
 header : {

 display : "flex" ,
    justifyContent : "space-between" , 
    alignItems : "center" , 
    flexDirection : "row" , 
    width : "100%" , 
    marginTop : 40 , 
    height : 60,
 },
 imageleft  : {
height : 45 , 
width : 45,
marginLeft : 10
} , 
 imageright  : {
height : 45 , 
width : 45,
marginRight  : 10

} , 
  body : {
 
  width : "100%" ,
  minHeight : "70%",
  display : "flex" ,
    justifyContent : "flex-start" , 
    flexDirection : "row" ,
height : "90%" ,
  },
  optionhandler : {
width : "100%" , 
height : "100%", 
display : "flex" , 
justifyContent : "flex-start" , 
flexDirection : "column" , 
paddingBottom : 50

  },
  OptionDisplay : {
width : "95%", 
marginTop : "2%" ,
height : "70%", 
    display : "flex" , 
justifyContent : "flex-start" , 
flexDirection : "row" , 
gap : "1%",
  boxShadow: '5px 5px 5px 5px rgba(0, 0, 0, 0.5)',
borderRadius : 20,
  margin : "2%",
  padding  : 20
  } ,
    Addtype : {

    height : "100%" ,
    width : "45%" ,
    display : "flex" , 
    justifyContent :"flex-start" , 
    alignItems : "center",
    gap : 20
  },
  historiqueitem : {
      display : "flex" ,
      justifyContent : "flex-start" , 
      alignItems : "center" , 
      minWidth : 150 , 
             boxShadow: '5px 5px 5px 5px rgba(0, 0, 0, 0.5)',
color  :"white",
      margin : 13 ,
      maxHeight : 50 , 
      padding  : 12 ,
  },
  Input : {
    width: "40%",
    height: 50,
    borderWidth: 2, // Must be set for the border to show
    borderRadius: 10, // Optional: for rounded corners
 fontSize : 20,
 color : "white" ,
 
  } ,
  Main : {
width : "80%" ,
display : "flex" , 

  } , 
  MenuOptions : {
    width : "100%" ,
    height : "12%" ,
      display : "flex" ,
    justifyContent : "space-around" , 
    flexDirection : "row" ,
  },
  ButtonOption :  {

    paddingHorizontal :30, 
    paddingVertical : 20 ,
    borderRadius : "20%" ,
        boxShadow: '5px 5px 5px 0px rgba(0, 0, 0, 0.5)',

  },

  ProductList : {
    width : "100%" ,
    marginTop : "5%" ,
    height : "80%" ,
      display : "flex" ,
    justifyContent : "flex-start" , 
    flexDirection : "row" ,
    flexWrap : "wrap",
    gap : 13,
marginLeft : 10,
  } ,
  OrderListHandler : {
width : "20%" ,  
fontSize : 20,
height : "100%"
},
imagehandler :  {
  height : "90%" ,
  width : "100%" ,
  borderRadius : 20,
},
contentoder : {
position : "absolute" , 
top  : "5%" ,
width : "90%" , 
height : "90%" ,
left : "5%"

},
facturedetail : {



},
detailhandler  : {
display : "flex" ,
justifyContent:"center",
alignItems  : "center",
flexDirection : "row", 
marginBottom : 10
},
image : {
  height : 60 , 
  width : 60
} , 
product :  {
     display : "flex" ,
    justifyContent : "flex-start" , 
    flexDirection : "row" ,
        backgroundColor : "white",
      height : 60 , 
  minWidth : 120
},
confirmebutton : {
  padding : 10,
  marginTop : 20,
  textAlign : "center" ,
    borderRadius : "20%" ,
        boxShadow: '5px 5px 5px 5px rgba(0, 0, 0, 0.5)',
}
});