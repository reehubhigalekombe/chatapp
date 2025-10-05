import React, { useEffect, useRef, useState } from "react";
import { View, ImageBackground,  Text, StyleSheet, TouchableOpacity, Image, FlatList, Platform, KeyboardAvoidingView} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import EmptyChat from "../components/EmptyChat";
import MessageInput from "../components/MessageInput";
import EmojiSelector from "react-native-emoji-selector";
import axios  from "axios";
import Icon  from "react-native-vector-icons/Ionicons";
import { useRoute } from "@react-navigation/native";
import { useNavigation } from "@react-navigation/native";
import ChatList from "./ChatList";

type Message = {
    id: string;
    text: string;
    sender?: string,
    timeStamp: string
};

type RouteParams ={
    user: {
        id: string,
        name: string,
        avatar: string,
        online: boolean,
        lastMessage? :string,
        message? : string,
        timeStamp? : string
    };
};
export default function Chats() {
    const route = useRoute();
    const navigation = useNavigation()
    const user  = (route.params as RouteParams | undefined )?.user;
    if(!user) {
        return <ChatList/>
    }
      const [messages, setMessages] = useState<Message[]>(
        user.message || []
    );
    const[isOnline, setIsOnline] = useState(true)
    const[input, setInput] = useState("")
    const[showEmojiPicker, setShowEmojiPicker] = useState(false);

    const ws = useRef<WebSocket | null>(null);
    const BASE_URL = "http://10.0.2.2:5002";
    const WS_URL = "ws://10.0.2.2:5002"

 useEffect(() => {
    const fetchMessages = async () => {
        try{
            const res = await axios.get(`${BASE_URL}/messages`);
            console.log("Fetching from the backend", res.data);

            const formartted = res.data.map((msg: any) => ({
                id: msg._id,
                text: msg.text,
                sender: msg.sender
            }));
            setMessages(formartted)

        }catch(err) {
            console.error("Error found while retriveing the messages:",err)
        }
    };
               fetchMessages();

               ws.current = new WebSocket(WS_URL);
ws.current.onopen = () => {
  console.log("WebSocket connected successfully");
  
  ws.current?.send(JSON.stringify({
    type: "join", user: "me"
  }))
};

ws.current.onmessage = (event) => {
  try {
    const data = JSON.parse(event.data);
    const newMessage: Message = {
      id: Date.now().toString(),
      text: data.message,
      sender: data.sender,
    };
    setMessages((prev) => [newMessage, ...prev]);

    if(data.type === "status") {
        setIsOnline(data.online)
        return;
    }
  } catch (err) {
    console.error("WebSocket message parse error:", err);
  }
};

               ws.current.onerror = (err) =>
                console.error("WebSocket error", err);
               ws.current.onclose = () =>
                console.log("WebSocket has been closed");
               return () =>{
                ws.current?.close()
               }

 }, [user.name])

    const handleSend = (msg: string) => {
        if(!msg.trim()) return;

const newMessage = { 
    id: Date.now().toString(), 
    text: msg, 
    sender: "me"
};

setMessages((prev) => [ newMessage, ...prev]);

ws.current?.send(JSON.stringify({message: msg, sender: "me"}))
setInput("")
    }

    const handleEmojiSelected = (emoji: string) => {
        setInput((prev) => prev + emoji)
    }
    return (
<SafeAreaView style={styles.container}>
<KeyboardAvoidingView
style={{flex: 1}}
behavior={Platform.OS === "ios" ? "padding" : undefined}
keyboardVerticalOffset={90}
>
    <View style={styles.header}> 
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.arrow}>
            <Icon name="arrow-back" size={22} color="white" />
        </TouchableOpacity>
       
       <TouchableOpacity onPress={() => navigation.navigate("Profile", {user})}>
         <Image  source={{uri:  user.avatar}}
        style={styles.avatar}  />
       </TouchableOpacity>
        <View style={styles.status}>
            <Text style={styles.senderName}>{user.name}</Text>
        <Text style={isOnline  ? styles.online :  styles.offline}>
            {isOnline? "online" : "offline"}
        </Text>
        </View>
    </View>

    <View style={{flex: 1}}>
   <ImageBackground 
            source={require("../assets/orig.jpg")}
            style={styles.wallpaper}
            resizeMode="repeat"
            >

  <View style={styles.messagePorts}>
    {messages.length === 0 ? (
        <EmptyChat/>
    ) : (
            <FlatList
data={messages}
keyExtractor={(item)=> item.id}
renderItem={({item}) => (
<View 
style={[
    styles.messageBubble,
    item.sender === "me" ? styles.myMessage : styles.theirMessage
]}>
    <Text style={[
        styles.messageText,
        item.sender === "me" ? styles.myMessageText : styles.theirMessageText
    ]}>
        {item.text}
    </Text>
    </View>
)}
inverted
/>    )}
</View>

{showEmojiPicker && (
    <EmojiSelector
    onEmojiSelected ={handleEmojiSelected}
    showSearchBar={false}
    columns={8}

     />
)}

<View style={styles.wrapper}>
<MessageInput 
onSend={handleSend}
onToggleEmoji={() => setShowEmojiPicker((prev) => !prev)}
/>
</View>
            </ImageBackground>
    </View>

</KeyboardAvoidingView>

</SafeAreaView>
    )
}
const  styles = StyleSheet.create({
    container: {
        flex: 1,
        width: "100%",
   
    },
messagePorts: {
    flex: 1,
    padding: 12,
},
messageBubble: {
    alignSelf: "flex-start",
    maxWidth: "70%",
    borderRadius: 12,
    padding: 8,
    marginVertical: 12,
}, 
myMessage: {
    alignSelf: "flex-end",
    backgroundColor: "white"
},

header: {
flexDirection: "row",
alignItems: "center",
backgroundColor: "#171616ff",
borderColor: "white",
borderBottomWidth: 0.1,
padding: 12,
},
status: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
},

senderName: {
fontSize: 24,
color: "white",
fontWeight: "bold",
marginLeft: 5,
fontFamily: "Times New Roman",
},

online: {
    fontSize: 18, 
    color: "white",
    fontFamily: "Times New Roman",
},
offline: {
   fontSize: 14, 
    color: "green",
    fontFamily: "Times New Roman",   
},
wallpaper: {
    width: "100%",
    flex: 1,
},
theirMessage: {
alignSelf: "flex-start",
backgroundColor: "#203cc8ff",
borderRadius: 12


},
messageText: {
fontSize: 18,
textAlign: "justify",

},
    chatItem: {
        flexDirection: "row",
        backgroundColor: "white",
        borderBottomWidth: 0.5, 
        paddingVertical: 11,
        paddingHorizontal: 15,
    },
    avatar: {
        width: 50,
        height: 50,
        borderRadius: 25,
        marginRight: 12,
    },
    chattingPot: {
        flex: 1
    },
    message: {
        fontSize: 16,
        color: "#aaa"
    },
    name: {
        fontWeight: "bold",
        fontSize: 20,
        color: "white"
    },
    arrow: {
        marginRight: 12,
    },
    time: {
        fontSize: 14,
        color: "green"
    },
    myMessageText: {
        color: "black"
    },
    theirMessageText: {
        color: "white"
    },
    wrapper: {
        backgroundColor: "transparent",
    },

    

})