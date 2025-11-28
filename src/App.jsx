import React from 'react'
import Titulo from './components/Titulo'
import Contador from './components/Contador'

function App() {
  return (
    <div>
      <Titulo texto="Mi App Contador" color="rojo"/>
      <Contador/>
    </div>
  )
}

export default App
