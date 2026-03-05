import React, {useEffect, useState} from "react";
import {
View,
Text,
FlatList,
StyleSheet,
ActivityIndicator
} from "react-native";

export default function MonthlyAttendance(){

const [data,setData] = useState([])
const [yearData,setYearData] = useState([])
const [monthData,setMonthData] = useState([])
const [loading,setLoading] = useState(true)

const getAttendance = async () => {

try{

const response = await fetch(
"https://apihrms.cdat.work/Transaction/GET_APK_T_Employee_Attendance_Select?M_FinancialYearID=2025&M_MonthID=3&T_Employee_AttendanceID=0&AttendanceDate=&M_EmployeeID=8&M_UserID=0&Flag=MonthlyAttendance&Language=Marathi&Top=10"
)

const json = await response.json()

alert("API RESPONSE",json)

setData(json.Data || json.Table || [])

}
catch(error){
console.log(error)
}

setLoading(false)

}

const getYearDDL = async () => {

try{

const response = await fetch(
"https://apihrms.cdat.work/CommonDDLData/Get_DDL_M_FinancialYear_Select?M_UserID=7&Flag=Master"
)

const json = await response.json()

console.log("API RESPONSE",json)

setData(json.Data || json.Table || [])

}
catch(error){
console.log(error)
}

setLoading(false)

}


const getMonthDDL = async () => {

try{

const response = await fetch(
"https://apihrms.cdat.work/CommonDDLData/Get_DDL_M_Month_Select?M_UserID=7&Language=English&Flag=Master"
)

const json = await response.json()

alert("API RESPONSE",json)

setData(json.Data || json.Table || [])

}
catch(error){
console.log(error)
}

setLoading(false)

}
useEffect(()=>{
getAttendance()
getYearDDL()
getMonthDDL()
},[])

if(loading){
return(
<ActivityIndicator
size="large"
style={{marginTop:50}}
/>
)
}

return(

<View style={styles.container}>


<View style={styles.headerRow}>

<Text style={styles.headerText}>Date</Text>

<View style={{flex:1,alignItems:"center"}}>
<Text style={styles.headerText1}>In Time</Text>
<Text style={styles.headerText}>Out Time</Text>
</View>

<Text style={styles.headerText}>Status</Text>

</View>


{/* <FlatList
data={data}
keyExtractor={(item,index)=>index.toString()} */}

{/* renderItem={({item})=>( */}
<View style={styles.row}>

<Text style={styles.date}>Date:
{/* {item?.AttendanceDate} */}
</Text>

<View style={styles.timeBox}>

<Text style={styles.time}>InTime:
{/* {item?.InTime} */}
</Text>

<Text style={styles.time1}>OutTime
{/* {item?.OutTime || "-"} */}
</Text>

</View>

<Text style={styles.status}>Status:
{/* {item?.AttendanceStatus} */}
</Text>

</View>
{/* )}
/> */}
{/* <FlatList
data={yearData}
keyExtractor={(item,index)=>index.toString()}

renderItem={({item})=>(
<View style={styles.row}>

<Text style={styles.date}>
{item?.AttendanceDate}
</Text>

<View style={styles.timeBox}>

<Text style={styles.time}>
{item?.InTime}
</Text>

<Text style={styles.time}>
{item?.OutTime || "-"}
</Text>

</View>

<Text style={styles.status}>
{item?.AttendanceStatus}
</Text>

</View>
)}
/> */}
</View>

)

}

const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:"#fff",
padding:10
},

headerRow:{
flexDirection:"row",
backgroundColor:"#1f4e79",
padding:25,height:100,
borderRadius:8,
marginBottom:10
},

headerText:{
color:"#fff",
fontWeight:"bold",
flex:1,
textAlign:"center"
},
headerText1:{
borderBottomColor:'white',
borderBottomWidth:1,
color:"#fff",
fontWeight:"bold",
marginBottom:5

},
row:{
flexDirection:"row",
paddingVertical:15,
borderBottomWidth:1,
borderColor:"#ddd",
alignItems:"center"
},

date:{
flex:1,
textAlign:"center"
},

timeBox:{
flex:1,
alignItems:"center"
},

time:{
fontSize:14,
borderBottomColor:'black',
borderBottomWidth:1
},
time1:{
fontSize:14
},
status:{
flex:1,
textAlign:"center"
}

})


