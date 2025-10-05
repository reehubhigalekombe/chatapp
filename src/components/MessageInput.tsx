import React, { useState } from "react";
import { View, TextInput, TouchableOpacity,StyleSheet} from "react-native";
import { Text } from "react-native-gesture-handler";
import  Icon from "react-native-vector-icons/Ionicons";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons"

type Props = {
    onSend: (message: string) => void;
    onUploadFile?: () => void;
    onToggleEmoji: () => void
}
export default function MessageInput({onSend, onToggleEmoji}: Props) {

    const [input, setInput] = useState("");

    const handleSend = () => {
        if(input.trim()) {
            onSend(input.trim());
            setInput("")
        }
    };

    return (
        <View>      
<View style={styles.mainPort}>
<TouchableOpacity onPress={onToggleEmoji}>
    <Text style={{fontSize: 24}}>
        😊
    </Text>
</TouchableOpacity>

    <TouchableOpacity style={styles.iconButtons} 
    onPress={() => onUploadFile?.()}>
         <Icon name="attach" size={26}  color="gray"/>
    </TouchableOpacity>
<TextInput 
style={styles.inputs}
value={input}
returnKeyType="send"
blurOnSubmit={false}
onSubmitEditing={handleSend}
onChangeText={setInput}
placeholder="Send Message"
placeholderTextColor="#888"
/>
{
    input.trim().length === 0 ? (
        <TouchableOpacity style={styles.iconButtons}>
            <Icon name="mic" size={26} color="gray"/>
        </TouchableOpacity>
    ) : (
        <TouchableOpacity onPress={handleSend} style={styles.sendButton}>
            <Icon name="send" size={26} color="gray"/>
        </TouchableOpacity>
    )
}
</View>
        </View>
    )
}
const  styles = StyleSheet.create({
mainPort: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    borderTopWidth: 1,
    padding: 8,
    borderRadius: 25
},
inputs: {
    flex: 1,
    marginRight: 6,
    paddingVertical: 8,
    paddingHorizontal: 6,
    borderRadius: 20,
    borderColor:"#f0f0f0",
    backgroundColor: "white",
    fontSize: 16
}, 
sendButt: {
    backgroundColor: "grey",
    padding: 10,
    borderRadius: 20,
},
iconButtons: {
    backgroundColor: "white",
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    padding: 10
},
sendButton: {
     backgroundColor: "white",
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    padding: 10,
    transform: [{rotate: "-30deg"}]
}
})