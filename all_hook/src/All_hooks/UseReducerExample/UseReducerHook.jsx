import React, { useReducer } from 'react'
import { useState } from 'react'

  const reducer=(state,action)=>{
    switch(action.type){
      case 'increment':
        return {count:state.count+1};
        case 'decrement':
          return {count:state.count-1}
    }
   
  }


function UseReducerHook() {
    const [state,dispatch]=useReducer(reducer,{count:0});
  return (
    <div>
        <p>{state.count}</p>
      <button onClick={()=>dispatch({type:"increment"})}>+</button>
      <button onClick={()=>dispatch({type:"decrement"})}>-</button>
    </div>
  )
}

export default UseReducerHook;
