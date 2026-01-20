import { ButtonsvalueMenu } from "@/data/managerdata";
import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
export default function HomeManger (){
    const route = useRouter() ; 
const Menubuttonjsx = ButtonsvalueMenu.map((item) =>{
    return(
     <TouchableOpacity style={style.ButtonOption }  key={item.id}>
              <Text style={{textAlign : "center" , color : "white" ,fontSize : 20,paddingTop : "20"}}> {item.title} </Text>
            </TouchableOpacity>
    )
})
    return(
        <View style = {style.Maincontainer} >
              
          {Menubuttonjsx}
        </View>
    )
}
const style = StyleSheet.create({
    Maincontainer : {
       height : "20%",
  
        display : "flex" , 
        justifyContent : "space-around" , 
       
        flexDirection :"row" , 
  
    },
      ButtonOption :  {
    borderRadius : "20%" ,
        boxShadow: '5px 5px 5px 5px rgba(0, 0, 0, 0.5)',
        width : 200, 
        height  : 70 , 
        textAlign : "center"
  },
})