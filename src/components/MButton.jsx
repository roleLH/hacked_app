import React, { useEffect, useState } from "react";

const BUTTONTYPE = {
  number : {
    id : 1,
    str: "number",
    style : "dr-btn--brown",
  },
  variable : {
    id : 2,
    str: "variable",
    style : "dr-btn--green",
  },
  function : {
    id : 3,
    str: "function",
    style : "dr-btn--lightblue",
  },
  symbol : {
    id : 4,
    str: "symbol",
    style : "dr-btn--orange",
  },
  string : {
    id : 5,
    str: "string",
    style : "dr-btn--"
  },

  input : {
    id : 9,
    str: "input",
    style : "dr-btn--pink",
  }
}

const DEFAULT_STYLE = BUTTONTYPE.number


function BtnStyle(type) {
  let info = BUTTONTYPE[type]
  if(!info) {
    return DEFAULT_STYLE.style
  }
  return info.style
}

/**
 * 
 * @param {type, name, action} props 
 */
function MButton(props) {
  let style = 'dr-btn ';
  if(props.type) {
    style = style + BtnStyle(props.type);
  }
  return <button className={style} onClick={() => {
    if(props.action) {
      props.action();
    }
  }}>{props.name}</button>
}


export {
  BUTTONTYPE,
  BtnStyle,
  MButton,
}