// import logo from './logo.svg';
import './App.css';
import Alert from './components/Alert';
import Navbar from './components/Navbar';
import Textform from './components/Textform';
import React, { useState } from 'react'
// import About from './components/About';
// import {
//   BrowserRouter as Router,  
//   Routes,
//   Route,
//   Link
// } from "react-router-dom";




function App() {
  const [mode,setMode] = useState("light");
  const [alert,setAlert] = useState(null);

  const showAlert =(message,type)=>{
    setAlert({
      msg: message,
      type: type
    })
    setTimeout(()=>{
      setAlert(null);
    },2000);
  }

  const toggleMode = ()=>{
    if (mode==="light"){
      setMode('dark');
      document.body.style.backgroundColor = "grey"
      document.title ="TextUtils -Dark Mode"
      showAlert("Dark mode has been enables", "success");
    }
    else{
      setMode("light");
      document.body.style.backgroundColor =  "white"
      document.title= "TextUtils -Light Mode"
      showAlert("Light mode has been enables", "success");

    }
  }
  return (
   <>
        <Navbar title="TextUtils" mode={mode} toggleMode={toggleMode} />
        <Alert alert={alert} />
        <div className="container">
          {/* <Routes>
            <Route exact path="/about" element={<About />} />
            <Route
             exact path="/"
              element={<Textform showAlert={showAlert} heading="Enter a text to analyze below" mode={mode} />}
            />
          </Routes> */}
          <Textform showAlert={showAlert} heading="Enter a text to analyze below" mode={mode} />
        </div>
    </>
  );
}

export default App;