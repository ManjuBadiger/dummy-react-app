import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Videos from './components/Videos'
import Header from './components/Header'  
import './App.css'

function App() {
  return (
    <>
      <Header />
      <Videos />  
    </>
  )
}

export default App
