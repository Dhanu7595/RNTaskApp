import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,BackHandler,Alert
} from "react-native";
import {useEffect} from 'react';
export default function HomeScreen({navigation}) {
     const handlePress = () => {
       
        navigation.replace("MonthlyAttendance");
        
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
  return (
    <View style={styles.container}>
      
      <ScrollView>

        <View style={styles.header}>
          <View style={styles.profileRow}>
            <Image
              source={{ uri: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png" }}
              style={styles.avatar}
            />

            <View style={{flexDirection:"row"}}>
                <View>
              <Text style={styles.hello}>Hello </Text>
              <Text style={styles.name}>Ganesh Karne</Text>
            </View>
            <View  style={{flex:0.8,alignItems:'flex-end',justifyContent:'flex-end'}}>
             <Image source={require('../images/2.jpg')}
                  style={{height:50,width:50,borderRadius:75,borderColor:'black',borderWidth:1,alignItems:'flex-end',ustifyContent:'flex-end'}}
                  />
            </View></View>
          </View>
<View style={{flexDirection:'row',flex:1,marginTop:10,}}>
          <Text style={styles.year}>   2025-2026    ^</Text> 
          <Text style={styles.year1}>                                     March   ^ </Text>
        </View></View>

    
        <View style={{backgroundColor:"#fff",
margin:15,
padding:15,
borderRadius:10,}}>
        <View style={styles.dateBox}>
            <Image source={require('../images/3.png')}
                  style={{height:20,width:20,borderRadius:10,}}
                  />
          <Text style={styles.date}> Mar 5, 2026</Text>
          <Text style={styles.status}>                                 In</Text>
        </View>

     
        <View style={styles.checkContainer}>

          <View style={styles.checkIn}>
            <Text style={styles.checkTitle}>CHECK IN</Text>
             <Image source={require('../images/4.jpg')}
                  style={{height:40,width:40,borderRadius:20,marginTop:5}}
                  />
            <Text style={styles.time}>10:10 AM</Text>
          </View>

          <View style={styles.checkOut}>
            <Text style={styles.checkTitle}>CHECK OUT</Text>
             <Image source={require('../images/5.png')}
                  style={{height:40,width:40,borderRadius:20,marginTop:5}}
                  />
            <Text style={styles.time}>--|--</Text>
          </View>

        </View>
</View>
  
        <TouchableOpacity style={styles.markAttendance}>
            <View style={{flexDirection:'row',alignItems:'center'}}>
             <Image source={require('../images/6.png')}
                  style={{height:40,width:40,borderRadius:20,marginTop:5}}
                  />
          <Text style={styles.markText}>    Mark Attendance                          -></Text>
          </View>
        </TouchableOpacity>

       
        <View style={styles.statsRow}>

          <View style={styles.statCard}>
            <Text style={styles.number}>0</Text>
            <Text style={styles.label}>Present Days </Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.number}>0</Text>
            <Text style={styles.label}>Absent Days</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.number}>0</Text>
            <Text style={styles.label}>Late Arrivals</Text>
          </View>

        </View>

       
        <TouchableOpacity style={styles.listCard} onPress={handlePress}>
            <View style={{flexDirection:'row',alignItems:'center'}}>
             <Image source={require('../images/7.png')}
                  style={{height:60,width:60,borderRadius:30,marginTop:5,marginHorizontal:10}}
                  />
                  <View>
          <Text style={styles.listTitle}>Weekly Attendance</Text>
         <Text style={styles.listSub}>View this week's records</Text></View>
          </View>
           
        </TouchableOpacity>

   
        <TouchableOpacity style={styles.listCard} >
            <View style={{flexDirection:'row',alignItems:'center'}}>
             <Image source={require('../images/8.png')}
                  style={{height:40,width:40,borderRadius:20,marginTop:5,marginHorizontal:10}}
                  />
                  <View>
          <Text style={styles.listTitle}>Year/Month Attendance</Text>
          <Text style={styles.listSub}>View monthly summary</Text></View></View>
        </TouchableOpacity>

      </ScrollView>

   
      <View style={styles.bottomNav}>
        <Text style={styles.navItem}>Home</Text>
        <Text style={styles.navItem}>Profile</Text>
        <Text style={styles.navItem}>Logout</Text>
      </View>

    </View>
  );
}
const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:"#0d1b2a"
},

header:{
padding:20
},

profileRow:{
flexDirection:"row",
alignItems:"center"
},

avatar:{
width:50,
height:50,
borderRadius:25,
marginRight:10
},

hello:{
color:"#fff",
fontSize:14
},

name:{
color:"#fff",
fontSize:18,
fontWeight:"bold"
},

year:{
color:"#fff",
marginTop:10
},
year1:{
    flex:1,
alignSelf:'flex-end',
justifyContent:'flex-end',
color:'white'
},
dateBox:{

flexDirection:"row",
// justifyContent:"space-between",
borderBottomColor:'black',
borderBottomWidth:1,margin:10

},

date:{
fontSize:16
},

status:{
    
fontStyle:"italic",
flex:0.8,alignSelf:'flex-end',justifyContent:'flex-end'
},

checkContainer:{
flexDirection:"row",
justifyContent:"space-around",
marginTop:10
},

checkIn:{
backgroundColor:"#ef476f",
padding:20,
borderRadius:10,
width:"40%",
alignItems:"center"
},

checkOut:{
backgroundColor:"#f8961e",
padding:20,
borderRadius:10,
width:"40%",
alignItems:"center"
},

checkTitle:{
color:"#fff",
fontWeight:"bold"
},

time:{
color:"#fff",
fontSize:18,
marginTop:10
},

markAttendance:{
backgroundColor:"#6c757d",
margin:15,
padding:15,
borderRadius:10,
alignItems:"center"
},

markText:{
color:"#fff",
fontWeight:"bold"
},

statsRow:{
flexDirection:"row",
justifyContent:"space-around",
marginTop:10
},

statCard:{
backgroundColor:"#fff",
padding:15,
borderRadius:10,
alignItems:"center",
width:"28%"
},

number:{
fontSize:22,
color:"green",
fontWeight:"bold"
},

label:{
fontSize:12,
textAlign:"center"
},

listCard:{
backgroundColor:"#fff",
margin:15,
padding:20,
borderRadius:10
},

listTitle:{
fontWeight:"bold",
fontSize:16
},

listSub:{
color:"gray",
marginTop:5,
},

bottomNav:{
flexDirection:"row",
justifyContent:"space-around",
padding:15,
backgroundColor:"#fff"
},

navItem:{
fontWeight:"bold"
}

})