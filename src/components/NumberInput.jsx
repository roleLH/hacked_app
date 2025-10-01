import React, { useEffect, useState } from "react";
import * as MButton from "./MButton"


let BTN_VALUES = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
const NUMBER_STYLE = MButton.BUTTONTYPE.number.style;

function NumberInput(props) {

  let [inputValue, setInput ] = useState("");

  let btns = BTN_VALUES.map((val) => {
    return <button className={`dr-btn ${NUMBER_STYLE}`} onClick={() =>{
      if(inputValue.length < 6) {
        setInput(inputValue + val);
      }
    }}>{val}</button>
  });

  return <div className="input-container">
    <div className="input-panel">
      <div >
         <input type="text" className="number-display" maxLength={6} value={inputValue} placeholder="------"></input>
      </div>
     <div className="buttons-grid">
      {btns}  
     </div>
     
    </div>
    <div className="input-method">
      <button className="dr-btn dr-btn--warning" onClick={() => {
        setInput(inputValue.slice(0, -1));
      }} >CE</button>
      <button className="dr-btn dr-btn--green" onClick={() => {
        if(props.onNumberInput) {
          props.onNumberInput(inputValue);
        }
      }}>OK</button>
    </div>
  </div>
}


export default NumberInput;