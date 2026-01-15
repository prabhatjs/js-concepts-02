import React from 'react'
import {easeInOut, motion} from 'framer-motion'
function App() {

  return (
    <div>
      <motion.h1 initial={{y:50,opacity:0}}
      animate={{y:0,opacity:1}}
      transition={{duration:3,ease:"easeInOut"}}
      className='heading'>
        my web page style 
      </motion.h1>
      <motion.h1 initial={{y:40,opacity:0}}
      animate={{y:0,opacity:1}}
      transition={{duration:4 ,ease:"easeInOut"}}
      className='heading'>
        my web page style 
      </motion.h1>
      <motion.h1 initial={{y:30,opacity:0}}
      animate={{y:0,opacity:1}}
      transition={{duration:5,ease:"easeInOut"}}
      className='heading'>
        my web page style 
      </motion.h1>
      <motion.h2 style={{overflow:"hidden", whiteSpace:"nowrap", textAlign:"center"}}
      initial={{width:0}}
      animate={{width:"100%"}}
      transition={{duration:5,ease:"easeInOut"}}
      >Hello Prabhat </motion.h2>

    </div>
  )
}

export default App
