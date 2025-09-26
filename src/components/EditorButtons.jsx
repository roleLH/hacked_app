import React, { useEffect, useState } from "react";
import * as MButton from "./MButton"
const BUTTONTYPE = MButton.BUTTONTYPE

const NUMBER_NEXT_TOKEN = [
  "+", "-", "*", "/",
  "==", "<", ">", "~=",
  "and", "or", ","
];
const VARIABLE_NEXT_OTKEN = [
  "+", "-", "*", "/",
  "==", "<", ">", "~=",
  "(", "[", "=",
  "and", "or", ",", "."
];

const ALL_BUTTON_INFOS = [
  {value : 0, type: BUTTONTYPE.number, col: 0},
  {value : 1, type: BUTTONTYPE.number, col: 0},
  {value : 2, type: BUTTONTYPE.number, col: 0},
  {value : "...", type: BUTTONTYPE.number, col: 0},
  
  {value : "input", type: BUTTONTYPE.input, col: 1},
  {value : "var_a", type: BUTTONTYPE.variable, col: 1},
  {value : "var_b", type: BUTTONTYPE.variable, col: 1},
  {value : ".....", type: BUTTONTYPE.variable, col: 1},

  {value : "func", type: BUTTONTYPE.symbol, col: 2},
  {value : "if", type: BUTTONTYPE.symbol, col: 2, 
    next_token:[
      "0", "1", "2", "...", 
      "input", "var_a", "var_b", ".....",
    "func", 
    "{", "[", "(", "-", "not",
    "string", "true", "false"]},

  {value : "for", type: BUTTONTYPE.symbol, col: 2},
  {value : "while", type: BUTTONTYPE.symbol, col: 2},
  {value : "return", type: BUTTONTYPE.symbol, col: 2},

  {value : "{", type: BUTTONTYPE.symbol, col: 3},
  {value : "}", type: BUTTONTYPE.symbol, col: 3},
  {value : "(", type: BUTTONTYPE.symbol, col: 3},
  {value : ")", type: BUTTONTYPE.symbol, col: 3},
  {value : "[", type: BUTTONTYPE.symbol, col: 3},
  {value : "]", type: BUTTONTYPE.symbol, col: 3},

  {value : ">", type: BUTTONTYPE.symbol},
  {value : ">=", type: BUTTONTYPE.symbol},
  {value : "<", type: BUTTONTYPE.symbol},
  {value : "<=", type: BUTTONTYPE.symbol},
  {value : "==", type: BUTTONTYPE.symbol},
  {value : "~=", type: BUTTONTYPE.symbol},

  {value : "+", type: BUTTONTYPE.symbol},
  {value : "-", type: BUTTONTYPE.symbol},
  {value : "*", type: BUTTONTYPE.symbol},
  {value : "/", type: BUTTONTYPE.symbol},

  {value : "..", type: BUTTONTYPE.symbol},
  {value : "#", type: BUTTONTYPE.symbol},
  {value : "=", type: BUTTONTYPE.symbol},
  {value : ",", type: BUTTONTYPE.symbol},
  {value : ".", type: BUTTONTYPE.symbol},

  
  {value : "not", type: BUTTONTYPE.symbol},
  {value : "and", type: BUTTONTYPE.symbol},
  {value : "or", type: BUTTONTYPE.symbol},
  {value : "true", type: BUTTONTYPE.symbol},
  {value : "false", type: BUTTONTYPE.symbol},

  {value : "string", type: BUTTONTYPE.symbol},
  {value : "in", type: BUTTONTYPE.symbol},
  {value : "pairs", type: BUTTONTYPE.function},
  {value : "ipairs", type: BUTTONTYPE.function}


];

function EditorButtonsPanel(props) {



  return <div>

  </div>
}


