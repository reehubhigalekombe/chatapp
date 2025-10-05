import React, { useState } from "react";
import { View, Text, TextInput, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
import Icon  from "react-native-vector-icons/Ionicons";

type Contact = {
    id: string,
    name: string,
    avatar?: string
}

const dummyContacts: Contact[] =[
{ id: "1", name: "Esther" }, 
{ id: "2", name: " Siki"}, 
{ id: "3", name:  "Benja"}, 
{ id: "4", name: "Ian"}, 
{ id: "5", name: "Nafula"}, 
{ id: "6", name: "Mum"}, 
]
export default function StartChat() {
    const navigation = useNavigation();
    const[search, setSearch] = useState("");
    const filteredContacts = dummyContacts.filter((c) => 
    c.name.toLocaleLowerCase().includes(search.toLocaleLowerCase())
);
    return (
<View style={styles.port}>
   
   <View style={styles.searchRow}>
     <TouchableOpacity onPress={() => navigation.goBack()} style={styles.arrow}>
<Icon name="arrow-back" size={22} color="green"/>
    </TouchableOpacity>
<TextInput
placeholder="Search"
placeholderTextColor="white"
value={search}
onChangeText={setSearch}
style={styles.searchBar}
/>
   </View>

<FlatList  
data={filteredContacts}
keyExtractor={(item) => item.id}
renderItem={({item}) => (
    <TouchableOpacity style={styles.contacts}
    onPress={() => navigation.navigate("Chats" as never, {user: item})}>
<Text style={styles.contactName}>
    {item.name}
</Text>
    </TouchableOpacity>
)}
/>
</View>
    )
}
const styles = StyleSheet.create({
    port: {
        flex: 1, 
        backgroundColor: "white"
    },
    searchBar: {
        margin: 10,
        fontSize: 20,
        borderRadius: 20,
        padding: 10,
        borderColor: "black",
        borderWidth: 1,
        width: "80%",
    },
    contacts: {
        padding:15, borderBottomWidth: 0.5, borderColor: "#ccc"
    }, 
    contactName: {
        fontSize: 16,
color: "#333"
    },
    arrow: {
        marginRight: 10,
    },
    searchRow:{
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 10,
        paddingVertical: 10,
        backgroundColor: "#4CAF50"
    }
})
