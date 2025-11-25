import { ButtonsvalueMenu } from "@/data/managerdata";
import { useRouter } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";
import { styles } from "..";
export default function HomeManger (){
    const route = useRouter() ; 
const Menubuttonjsx = ButtonsvalueMenu.map((item) =>{
    return(
     <TouchableOpacity style={styles.button} onPress={()=>{route.push(`/managerplace/${item.title}`) } } key={item.id}>
              <Text style={styles.buttonText}> {item.title} </Text>
            </TouchableOpacity>
    )
})
    return(
        <View style = {styles.Maincontainer} >
              
          {Menubuttonjsx}
        </View>
    )
}
