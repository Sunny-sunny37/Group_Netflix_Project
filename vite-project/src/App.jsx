import { useState } from 'react'
import viteLogo from './assets/vite.svg'
import './App.css'
import Footer from "./Components/Footer/Footer"
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Footer/>
    </>
  )
}

export default App
