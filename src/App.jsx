import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Textutils from './components/Textutils'
import About from './components/About'
import Aleart from './components/Aleart'
import { Routes,Route } from 'react-router-dom'

function App() {
  //Navbar 
  const [mode,setmode]=useState("bg-body-tertiary")
  const [Txt,setTxt]=useState("text-dark")
  const [Text,setText]=useState("Light-Mode")
  //textUtil
  const [bg,setbg]=useState("bg-white")

  //Navbar,textutil
  const [border,setborder]=useState("border border-black")

  //Aleart
  const [aleart,Setaleart]=useState(null)

  const showAleart=(msg,type)=>{

    Setaleart({
      msg:msg,
      type:type
    })

    setTimeout(() => {
      Setaleart(null)
    }, 2000);
  }

  const toggle=()=>{
    if(mode==="bg-body-tertiary")
    {
      setmode("bg-black")
      setTxt("text-light")
      setText('Dark-Mode')
      showAleart('Dakr-mode is Activated!',"alert-success")
    }
    else
    {
      setmode("bg-body-tertiary")
      setTxt("text-dark")
      setText('Light-Mode')
      showAleart('Light-mode is Activated!',"alert-success")
    }
    
    if (bg === "bg-white")
    {
      setbg("bg-secondary")
      document.body.style.backgroundColor = "#6c757d";
    } 
    else 
    {
      setbg("bg-white")
      document.body.style.backgroundColor ="white"; 
    }
  

    if(border==="border border-black")
    {
      setborder("border border-white")
    }
    else
    {
      setborder("border border-black")
    }
  }

  return (
    <>
      <Navbar mode={mode} toggle={toggle} Txt={Txt} Text={Text} border={border}/>
      <Aleart aleart={aleart}/>

      <Routes>
        <Route path='/' element={<Textutils bg={bg} mode={mode} Txt={Txt} border={border} showAleart={showAleart}/>}/>
        <Route path='/About' element={<About/>}/>
      </Routes>
    </>
  )
}

export default App
