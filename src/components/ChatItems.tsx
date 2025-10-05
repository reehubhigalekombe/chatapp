import React from "react";
import { View, StyleSheet, Text, TouchableOpacity, FlatList, Image } from "react-native";
import { useNavigation } from "@react-navigation/native";


const dummyUsers = [
    {
        id: "1", 
        name: "Ken",
        avatar: "https://randomuser.me/api/portraits/women/1.jpg",
       online: true
    },
     {
        id: "2",
        name: "Higal",
        avatar: "https://randomuser.me/api/portraits/women/1.jpg",
       online: true
    },
    {
        id: "3", 
        name: "Vivi",
        avatar: "https://randomuser.me/api/portraits/women/1.jpg",
       online: true
    },
]

export default function ChatItem() {
    const navigation = useNavigation()

    return(

<FlatList 
data = {dummyUsers}
keyExtractor={(item) => item.id}
renderItem={({item}) => (
    <TouchableOpacity
    onPress={() => navigation.navigate("Chats", {user: item})}
    >
        <Image 
        source={{uri: item.avatar}} 
        style={styles.avatar} />
        <View style={{flex: 1}}>
            <Text style={styles.name}>
                {item.name}
            </Text>
            <Text style={styles.online}>
                {item.online}
            </Text>

        </View>

    </TouchableOpacity>
)}

/>


    )
}
const styles = StyleSheet.create({
    chatsItems: {
        flexDirection: "row",
        alignItems: "center",
        padding: 12,
        borderBottomColor: "#ccc",
        borderBottomWidth: 0.5
    },
  
    avatar: {
        width: 50,
        height: 50,
        borderRadius: 25,
        marginRight: 12,
    },

    myChats: {
        flex: 1,
    },
    topRow: {
        flexDirection: "row",
        justifyContent: "space-between",
    },
    name: {
        fontWeight: "bold",
        fontSize: 20,
        color: "white"
    },
    
online: {
    fontSize: 18, 
    color: "white",
},
    time: {
        fontSize: 14,
        color: "gray"
    },
    message: {
        fontSize: 16,
        color: "gray",
        marginTop:  2
    }


})
