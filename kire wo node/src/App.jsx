import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Sec2 from './components/Sec2'
import Sec1 from './components/Sec1'
import Sec3 from './components/Sec3'
import Sec4 from './components/Sec4'
import Sec5 from './components/Sec5'
import Sec6 from './components/Sec6'

// In src/main.jsx or src/App.jsx
import 'bootstrap/dist/css/bootstrap.min.css';


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div className='bg-[#121212] h-screen'>
    <Sec1/>
    <Sec2/>
    <Sec3/>
    <Sec4/>
    <Sec5/>
    <Sec6/>
   </div>   
    </>
  )
}

export default App
