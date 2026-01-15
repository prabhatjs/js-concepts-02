import { useState } from 'react'

import './App.css'
import UseStateHook from './All_hooks/useStateExample/UseStateHook'
import UseEffectHook from './All_hooks/UseEffectExample/UseEffectHook'
import UseContext2 from './All_hooks/UseContextExample/UseContext2'
import UseReducerHook from './All_hooks/UseReducerExample/UseReducerHook'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    {/* <UseStateHook/> */}
    {/* <UseEffectHook/> */}
    {/* <UseContext2/> */}
    <UseReducerHook/>
    </>
  )
}

export default App
