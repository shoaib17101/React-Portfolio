import React, {useState} from "react";
function MyComponent(){
    const [name,setName]= useState()
    const UpdateName=()=>{
        setName('Shoaib')
      }
      const [Age,SetAge]=useState(0)
      const AddAge=()=>{
        SetAge(Age+1)
      }
     return(
        <>
        <h3>Name:{name} </h3>
        <button onClick={UpdateName} >Set Name</button>
        <h3>Age:{Age} </h3>
        <button onClick={AddAge} >Add Age</button>
        </>
     )
   }
export default MyComponent