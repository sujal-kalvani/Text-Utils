import React, { useState } from 'react'

export default function Textutils(props) {

  const [Text,setText]=useState("Enter Text here...")

  const handle_on_change=(event)=>{
    setText(event.target.value)
  }
  const upper=()=>{
    if(Text==="")
    {
      props.showAleart('Text Area cannot be empty!',"alert-danger")
      return false
    }
   setText(Text.toUpperCase())
   props.showAleart('Text converted to Uppercase Successfully',"alert-success")
  }
  const lower=()=>{
    if(Text==="")
      {
        props.showAleart('Text Area cannot be empty!',"alert-danger")
        return false
      }
    setText(Text.toLowerCase())
    props.showAleart('Text converted to Lowercase Successfully',"alert-success")
  }
  const clear=()=>{
    if(Text==="")
      {
        props.showAleart('Text Area cannot be empty!',"alert-danger")
        return false
      }
    setText("")
    props.showAleart('Text Area clear Successfully',"alert-success")

  }

  const vowels = (text) => {  
    const vowelCount = text.match(/[aeiouAEIOU]/g);  
    return vowelCount ? vowelCount.length : 0;  
  }  

  return (
   
    <div className={`textUtil ${props.bg} ${props.Txt}`}>

      <h2>Enter Text to analyze below</h2>

      <div className="form-floating"> 
        <textarea className={`form-control2 ${props.mode}  ${props.Txt}  ${props.border}`} onChange={handle_on_change} value={Text}></textarea>
        {/* <label htmlFor="floatingTextarea2">Enter Text here</label> */}
       </div>

        <div className='all-btns'>
          <button type="button" className={`btn btn-primary  ${props.border}`} onClick={upper}>Covert to Uppercase</button>
          <button type="button" className={`btn btn-primary  ${props.border}`} onClick={lower}>Covert to Lowercase</button>
          <button type="button" className={`btn btn-primary  ${props.border}`} onClick={clear}>Clear</button>
        </div>

        <div className={`Text-summary ${props.mode}  ${props.border}`}  >
          <h2>Your Text Summary</h2>
          <p>{Text.trim()?Text.trim().split(/\s+/).length:0 } Words and {Text.length} characters</p>
          <p>{0.008 * Text.split(" ").length} minutes will take to read...</p>
          <p>{vowels(Text)} vowels contain</p>
          <h2>preview</h2>
          <p>{Text}</p>
        </div>
       
    </div>

  )
}
