import { ButtonsvalueSettings } from "@/data/managerdata";
import { useRouter } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";
import { styles } from "../..";
export default function setting () {
    const route = useRouter() 
const Menubuttonjsx = ButtonsvalueSettings.map((item) =>{
    return(
     <TouchableOpacity style={styles.button} onPress={()=>{route.push(`/managerplace/setting/${item.title}`) } } key={item.id}>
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