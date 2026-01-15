import React from 'react'
import { useState } from 'react'
import Container from './Container';

function TransferList({listdata}) {
    const [leftitem,setleftItem]=useState();
    const [rightitem,setrightItem]=useState();
    const [selectleftItem,setselectleftItem]=useState();

  return (
    <div>
      <Container items={leftitem}/>
      <Contaroller/>
      <Container items={rightitem}/>
    </div>
  )
}

export default TransferList
