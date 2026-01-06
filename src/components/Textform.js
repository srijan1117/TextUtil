import { useState } from "react"
import React from 'react'


export default function Textform(props) {
    const [text, setText] = useState("")
    const [vowelCount, setvowelCount] = useState(0);

    const handleUpClick =()=>{
        console.log("Uppercase was clicked" + text);
        let newText = text.toUpperCase();
        setText(newText)
        props.showAlert("Converted to Uppercase", "success");
    }

    const handleLowClick =()=>{
        console.log("Lowercase was clicked" + text);
        let newText = text.toLowerCase();
        setText(newText)
        props.showAlert("Converted to Lowercase", "success");

    }

        const handleRemoveSpace =()=>{
        console.log("Remove Space was clicked" + text);
        let newText = text.replace(/\s/g, "");
        setText(newText)
        props.showAlert("Removed Space", "success");

    }

        const handleVowels =()=>{
        console.log("Vowels was clicked" + text);
        const count = (text.match(/[aeiou]/gi) || []).length;
        setvowelCount(count)
        props.showAlert("Total vowel found", "success");

    }

    const handleClearClick =()=>{
        console.log("Clear was clicked" + text);
        let newText = "";
        setText(newText)
        props.showAlert("Text cleared", "success");
    
    }

    const handleOnChange =(event)=>{
        console.log("On change")
        setText(event.target.value)
    }

    return (
    <>
    <div className="container" style={{color: props.mode === 'dark' ? 'white':'black'}}> 
        <h2 >{props.heading}</h2>
        <div className="mb-3">
            <textarea className="form-control" value={text} style={{backgroundColor: props.mode==='dark' ? 'grey':'white', color: props.mode==='dark' ? 'white':'black  '}} onChange={handleOnChange} id="myBox" rows="8"></textarea>
        </div>
        <button className ="btn btn-primary mx-1" onClick={handleUpClick}> Convert to Uppercase</button>
        <button className ="btn btn-primary mx-1" onClick={handleLowClick}> Convert to Lowercase</button>
        <button className ="btn btn-primary mx-1" onClick={handleClearClick}> Clear </button>
        <button className ="btn btn-primary mx-1" onClick={handleRemoveSpace}> Remove Space</button>
        <button className ="btn btn-primary mx-1" onClick={handleVowels}> Vowels</button>

    </div>
    <div className="container my-2" style={{color: props.mode==='dark' ? 'white':'black'}}>
        <h2>Your text</h2>
        <p>{text.split(" ").length} words, {text.length} characters</p>
        <p>{0.008 * text.split(" ").length} Minutes read</p>
        <h2>Preview</h2>
        <p>{text.length>0?text:"Enter in the textbox to preview here"}</p>
        <h2>Vowels</h2>
        <p>{vowelCount}</p>
    </div>
    </>
  )
}

