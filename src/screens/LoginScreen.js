import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,Image,BackHandler,Alert
} from "react-native";

import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../redux/authSlice";

export default function LoginScreen({ navigation }) {

  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")

  const dispatch = useDispatch()

  const { loading, user, error } = useSelector(state => state.auth)

  const handlePress = () => {
    dispatch(loginUser({ username, password }))
  //  alert("Login Successful",username);
    navigation.replace("Home");
    
  }




 useEffect(() => {
      const backAction = () => {
        Alert.alert("Hold on!", "Are you sure you want to go back?", [
          { text: "Cancel", onPress: () => null, style: "cancel" },
          { text: "YES", onPress: () => navigation.goBack() },
        ]);
        return true; 
      };
    
      const backHandler = BackHandler.addEventListener(
        "hardwareBackPress",
        backAction
      );
    
      return () => backHandler.remove();
    }, []);


  // useEffect(() => {
  //     //alert("Login Successful",user);
  //   if (user) {
  //    // alert("Login Successful");
  //     navigation.replace("Home")
  //   }
  // }, [user]);

  return (

    <View style={styles.container}>
        <View style={{flex:1,top: 0,  left: 0, right: 0,width:'100%',height:'50%',position: 'absolute',backgroundColor:'blue',}}></View>
     
      <Image source={require('../images/1.jpg')}
      style={{height:150,width:150,borderRadius:75,borderColor:'black',borderWidth:1}}
      />

      
      <View>
         <Text style={styles.title2}>Human Resource </Text>
               <Text style={styles.title3}> Management System</Text>
      </View>
   <View>
  {/* <View style={{backgroundColor:'blue',width:'100%',flex:1,position: "relative"}}></View> */}
<View style={{padding:10,alignItems:'center',width:350,height:350,borderColor:'gray',borderWidth:1,borderRadius:10,elevation:150,zIndex:2,backgroundColor:'white',}}>


      <Text style={styles.title}>LOGIN</Text>
<View  style={styles.inputView}>
      <TextInput
        placeholder="Username"
        placeholderTextColor="black"
        value={username}
        onChangeText={setUsername}
        style={styles.input}
      />
        <View>
                   <Image source={require('../images/6.png')}
                        style={{height:40,width:40,borderRadius:20,marginTop:5,marginHorizontal:10,alignSelf:'flex-end'}}
                        />
                        </View>
</View>
<View  style={styles.inputView}>
      <TextInput
        placeholder="Password"
        placeholderTextColor="black"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={styles.input}
      />
      <View>
                   <Image source={require('../images/10.png')}
                        style={{height:40,width:40,borderRadius:20,marginTop:5,marginHorizontal:10,alignSelf:'flex-end'}}
                        />
                        </View>
</View>
      <Text style={styles.title1}>Forget Password</Text>


      <TouchableOpacity style={styles.button} onPress={handlePress}>
<Text style={styles.buttonText}>
             {loading ? "Loading..." : "SIGN IN"}
        </Text>
       

      </TouchableOpacity>

      {error && (
        <Text style={styles.error}>
          {JSON.stringify(error)}
        </Text>
      )}
</View>
      <Text style={styles.title4}> Version 1.0.1</Text>
    </View>
</View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "white"
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,

  },

  title1: {
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 20,
    alignSelf:'flex-end',
    paddingRight:20
  },
  
  title2:{
fontSize: 16,
    fontWeight: "bold",
color:'white',
    alignSelf:'flex-end',
    paddingRight:20
  },
   title3:{
fontSize: 16,
color:'white',
    fontWeight: "bold",
marginBottom:10,
    alignSelf:'center',
    paddingRight:20
  },
  title4:{
fontSize: 16,
 
marginBottom:10,
    alignSelf:'center',
    paddingRight:20,
    marginTop:50,
  },
  input: {
  
   alignItems:'center',
    padding: 10,
    margin: 10,
    color:'black'
  },
inputView:{
borderWidth: 1,
    borderColor: "black",
    width: 280,
  justifyContent:'space-between',
    margin: 10,
    color:'black',
    flexDirection:'row',
},
  button: {
    backgroundColor: "#191970",
    width: 280,
    padding: 15,
    borderRadius: 10,
   
    marginBottom:15
  },

  buttonText: {
    color: "white",
    fontWeight: "bold",
    textAlign: "center"
  },

  error: {
    color: "red",
    marginTop: 10
  }

});


// import React, { useState } from "react"
// import { View, TextInput, Button, Text, ActivityIndicator } from "react-native"
// import { useDispatch, useSelector } from "react-redux"
// import { loginUser } from "../redux/authSlice"

// export default function LoginScreen() {

//   const [username, setUsername] = useState("")
//   const [password, setPassword] = useState("")

//   const dispatch = useDispatch()

//   const { loading, user, error } = useSelector(state => state.auth)

//   const handleLogin = () => {
//     dispatch(loginUser({ username, password }))
//   }

//   return (
//     <View style={{ padding: 20 }}>

//       <TextInput
//         placeholder="Username"
//         value={username}
//         onChangeText={setUsername}
//         style={{ borderWidth: 1, marginBottom: 10 }}
//       />

//       <TextInput
//         placeholder="Password"
//         value={password}
//         onChangeText={setPassword}
//         secureTextEntry
//         style={{ borderWidth: 1, marginBottom: 10 }}
//       />

//       {loading ? (
//         <ActivityIndicator />
//       ) : (
//         <Button title="Login" onPress={handleLogin} />
//       )}

//       {user && <Text>Login Successful</Text>}

//       {error && <Text>{error}</Text>}

//     </View>
//   )
// }