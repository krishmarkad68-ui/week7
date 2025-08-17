 import React from 'react'
 import './App.css'
 import { useState } from 'react'
 
 const App = () => {
  const [a, setA] = React.useState(0);
  const name = "krushna";
   return (
     <div>
       <h1>count : {a}</h1>
      <button onClick={() => setA(a+1)}>+</button> 
      
      <button onClick={() => setA(a-1)}>-</button>
     </div>
   )
 }
 
 export default App

 