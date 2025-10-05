import React, {useState} from "react";
import { View, Text, TouchableOpacity, StyleSheet, Modal} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";

type Props = {
    activeTab: string;
    setActiveTab: (tab: string) => void
}
export default function Navbar ({activeTab, setActiveTab}: Props) {
    const navigation = useNavigation()
    const tabs = ["Camera", "Chats", "Updates", "Groups", "Calls"];
    const[menuVisible, setMenuVisible] = useState(false)
    
    const handlePress = (tab: string) => {
        setActiveTab(tab);
        navigation.navigate(tab as never)
    }

    return(
        <View style={styles.container}>
<View style={styles.topNavbar}>
<Text style={styles.title}>
    Jambo
</Text>
<View style={styles.rightIcons}>
    <TouchableOpacity style={styles.icons}>
        <Icon  name="search-outline" size={22} color="white" />
    </TouchableOpacity>

    <TouchableOpacity style={styles.icons} onPress={() => setMenuVisible(true)}>
        <Icon  name="menu-outline" size={22} color="white" />
    </TouchableOpacity>
</View>
</View>
<Modal

visible = {menuVisible}
transparent
animationType="fade"
onRequestClose ={() => setMenuVisible(false)}
>
<TouchableOpacity onPress={() => setMenuVisible(false)} style={styles.float}>
<View style={styles.menu}>

     <TouchableOpacity onPress={() => {setMenuVisible(false);  navigation.navigate("OwnerProfile" as never)}} >
<View style={styles.settingsIcon}>
            <Icon  name="person-circle-outline" size={22} color="white" />
        <Text style={styles.menuStaff}>Profile</Text>
</View>
    </TouchableOpacity>

    <TouchableOpacity onPress={() =>  {setMenuVisible(false);  navigation.navigate("Settings" as never)}}>
       <View style={styles.settingsIcon}>
          <Icon  name="settings-outline" size={22} color="white" />
<Text style={styles.menuStaff}>Settings</Text>
       </View>
        
    </TouchableOpacity>

     <TouchableOpacity onPress={() =>  {setMenuVisible(false);  navigation.navigate("link" as never)}}>
        <View style={styles.settingsIcon}>
               <Icon  name="link-outline" size={22} color="white" />
 <Text style={styles.menuStaff}>App-Link</Text>
        </View>
    </TouchableOpacity>

     <TouchableOpacity onPress={() => setMenuVisible(false)}>
        <View style={styles.settingsIcon}>
               <Icon  name="hand-left-outline" size={22} color="white" />
 <Text style={styles.menuStaff}>Support & Feedback</Text>
        </View>
    </TouchableOpacity>
       <TouchableOpacity onPress={() => setMenuVisible(false)}>
        <View style={styles.settingsIcon}>
               <Icon  name="power-outline" size={22} color="white" />
 <Text style={styles.menuStaff}>Log-Out</Text>
        </View>
    </TouchableOpacity>
</View>
</TouchableOpacity>
</Modal>

<View style={styles.bottomNavbar}>
    {tabs.map((tab) => (
        <TouchableOpacity
        key={tab}
        onPress={() =>handlePress(tab)}
        style={styles.button}>
            <View style={styles.tabsIcon}>
{tab === "Camera" && (
    <Icon name="camera-outline" size={22}
    color={activeTab === tab ? "green" : "white"}  />
)}
       
                {tab !== "Camera" && (
                    <>
                      <Text 
            style={[
styles.textTab,
activeTab === tab && styles.activeTabText
               
            ]} >
                {tab}
            </Text>

                    </>         
                ) }
            </View>     
        </TouchableOpacity>
    ))}
</View>
        </View>

    )
}
const styles = StyleSheet.create({
    container: {
paddingVertical: 12,
backgroundColor: "black"
    },
    topNavbar: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 10,
        marginBottom: 6
    },
    title: {
        fontSize: 22,
        fontWeight: "bold",
        color: "white"
    },
    rightIcons: {
        flexDirection: "row"
    },
    icons: {
        marginHorizontal: 12,
    },
    float: {
        flex: 1, backgroundColor: "rgba(0,0,0,0.3)"
    },
    menu: {
        position: 'absolute',
        top: 50,
        right: 20,
        borderRadius: 10,
        padding: 10,
        elevation: 5,
        backgroundColor: "black"
    },
    menuStaff: {
        fontSize: 20, color: "white", padding: 8,
    },
    settingsIcon: {
        flexDirection: "row", paddingVertical: 6, paddingHorizontal: 10, alignItems: "center"

    },
    bottomNavbar: {
        flexDirection: "row",
        justifyContent: "space-around",
        borderTopWidth: 2
    },
    button: {
        flex: 1,
        alignItems: "center",
        paddingVertical: 8,
    },
    activeTabText: { 
        fontWeight: "bold",
        color: "green"
    },
    textTab: {
        color: "white",
        fontSize: 20,
    },
    tabsIcon: {
        flexDirection: "row",
        alignItems: "center"

    }

})