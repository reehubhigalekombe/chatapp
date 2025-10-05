import React from "react";
import { View, Text, StyleSheet } from "react-native";
export default function Updates() {
    return (
<View style={styles.container}>
    <Text style={styles. myText}>
        Hello World, Kindly find my Status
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