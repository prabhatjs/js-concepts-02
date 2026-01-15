import React from 'react'
import { useState } from 'react'

function UseStateHook() {
  const [count,setCount]=useState(0);
  return (
    <div>
      <p>Count:{count} </p>
      <button onClick={()=>setCount(prev=>prev+1)}>Increase count</button>
    </div>
  )
}

export default UseStateHook
