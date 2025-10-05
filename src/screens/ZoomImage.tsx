import React from "react";
import { View, TouchableOpacity, StyleSheet, Image } from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
import  Icon  from "react-native-vector-icons/Ionicons";

export default function() {
    const navigation = useNavigation();
    const route = useRoute();
    const {image} = route.params
    return(
<View style={styles.zoom}>
    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.arrow}>
        <Icon name="arrow-back"  size={24} color="green"/>
    </TouchableOpacity>
    <TouchableOpacity style={styles.drop} onPress={() => navigation.goBack()}>
<Image
source={{uri: image}} style={styles.fullImage}
/>
    </TouchableOpacity>
</View>
    )
}
const styles = StyleSheet.create({
    zoom: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "black",
    },
    arrow: {
        position: "absolute",
        left: 8,
        top: 10,
        padding: 5,
        backgroundColor: "white",
        borderRadius: 20

    },
    fullImage: {
        width: "100%",
        height: "100%",
        resizeMode: "contain"
    },
    drop: {
        flex: 1,
        width: "100%"
    }
})