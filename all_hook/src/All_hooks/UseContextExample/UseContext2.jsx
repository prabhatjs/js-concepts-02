import React from 'react'
import { useContext } from 'react';
import { createContext } from 'react';
import { useState } from 'react'
//create globalcontext
export const GlobalStateContext=createContext();
function UseContext2() {
    const [isToggle,setIsToggle]=useState(false);
  return (
    <GlobalStateContext.Provider value={{isToggle,setIsToggle}}>
    <div>
      <h1>Parent Components</h1>
        <ChildToggle/>
        <ChildDisplay/>
    </div>
    </GlobalStateContext.Provider>
  )
}

const ChildToggle=()=>{
    const {setIsToggle}=useContext(GlobalStateContext)
return (
    <div>
        <button onClick={()=>setIsToggle((prev)=>!prev)}>Toggle</button>
    </div>
)
}

const ChildDisplay=()=>{
    const {isToggle}=useContext(GlobalStateContext)
    return(
        <div>
            <p>Current State : {isToggle?"ON":"OFF"}</p>
        </div>
    )
}


export default UseContext2
