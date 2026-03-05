import React, { useEffect } from "react";
import { View, Text, StyleSheet } from "react-native";

export default function SplashScreen({ navigation }) {

  useEffect(() => {

    const timer = setTimeout(() => {
      navigation.replace("LoginScreen");
    }, 2000);

    return () => clearTimeout(timer);

  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>CDAT App</Text>
      <Text style={styles.subtitle}>Loading...</Text>
    </View>
  );
}

const styles = StyleSheet.create({

container:{
flex:1,
justifyContent:"center",
alignItems:"center",
backgroundColor:"#2c5d8a"
},

title:{
fontSize:28,
color:"#fff",
fontWeight:"bold"
},

subtitle:{
color:"#fff",
marginTop:10
}

});