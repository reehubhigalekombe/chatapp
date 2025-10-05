import React from "react";
import { View, Text, StyleSheet } from "react-native";
export default function Calls() {
    return (
<View style={styles.container}>
    <Text style={styles. myText}>
        Hello World, its Reagan making a phone call tonight
    </Text>
</View>
    )
}
const  styles = StyleSheet.create({
    container: {
        display: "flex",
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center"

    },
    myText: {
        color: "black",
        textAlign: "center"
    }
})