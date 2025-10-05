import React, {useEffect, useRef, useState} from "react";
import { View, StyleSheet, Text, Image, TouchableOpacity } from "react-native";
import { Camera, useCameraDevices } from "react-native-vision-camera";

export default function CameraScr() {
    const[hasPermission, setHasPermission] = useState(false)
    const devices = useCameraDevices();
    const device = devices.front ?? devices.back;
    const cameraRef = useRef<Camera>(null);
    const [photo, setPhoto] = useState<string | null>(null)


    useEffect(() => {
        (async () => {
            const status = await Camera.requestCameraPermission();
            setHasPermission(status === "authorized")
        })()
    }, []);

    const takePhoto = async () => {
        if(cameraRef.current) {
            const photoFile = await cameraRef.current.takePhoto();
            setPhoto(`file://${photoFile.path}`);
        }
    };

    if(!device)  return <Text>Please wait!! Loading Camera</Text>;
    if(!hasPermission) return <Text>Camera Application not permmited</Text>

    return (
<View style={styles.container}>
  {
    !photo ? (
        <>
        <Camera  
style={StyleSheet.absoluteFill}
device={device}
isActive={true}
ref={cameraRef}
photo={true}
        />
        <View style={styles.cameraControls}>
<TouchableOpacity style={styles.shutter} onPress={takePhoto}>
<Text style={styles.shutText}>
    📷
</Text>
</TouchableOpacity>
        </View>
        </>
    ) : (
        <View style={styles.prev}>
<Image  
source={{uri: photo}} style={styles.imagePrev}
/>
<TouchableOpacity style={styles.butt} 
onPress={() => setPhoto(null)}>
    <Text style={{color: "white", fontWeight: "bold"}}>
        Retake
    </Text>

</TouchableOpacity>

            </View>
    )
  }
</View>
    )
}
const  styles = StyleSheet.create({
    container: {
    flex: 1, 
    backgroundColor: "black"
    },
    cameraControls: {
        position: "absolute",
        bottom: 40,
        alignItems: "center"
    },
    shutter: {
        width: 80,
        height: 80,
        backgroundColor: "white",
        borderRadius: 40,
        justifyContent: "center",
        alignItems: "center"
    },
    shutText: {
        fontSize: 20
    },
    prev: {
        flex:1, alignItems: "center", justifyContent: "center"
    }, 
    imagePrev: {
        width: "100%", height: "80%", borderRadius: 10
    },
    butt: {
        marginTop: 10,
        padding:12,
        borderRadius: 8,
        backgroundColor: "#0a84ff"
    }

})