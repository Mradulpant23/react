import React, { useState } from 'react'
import Card from './components/Card'

const App = () => {
  let a=0;
  const[num ,setnum]=useState(0)
  const btnclk=()=>{
    
    setnum(num+1)
} 
// let a=23;
  return (
    
      < div id="cha" className='flex flex-wrap mt-10 ml-10 gap-6 rounded-4xl'>
    <Card user='mradul' p='kya banda hai yarr' age={num}/>
     <Card user='Roshan'p='kyo banda hai yarr' age={num}/>
    <Card user='Ayush'p='kiska banda hai yaar' age={num}/>
    <button onClick={btnclk}>click</button>
      </div>
  
  )
}

export default App
