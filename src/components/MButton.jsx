import React, { useEffect, useState } from "react";

const BUTTONTYPE = {
  number : {
    id : 1,
    style : "dr-btn--brown",
  },
  variable : {
    id : 2,
    style : "dr-btn--green",
  },
  function : {
    id : 3,
    style : "dr-btn--lightblue",
  },
  symbol : {
    id : 4,
    style : "dr-btn--orange",
  },

  input : {
    id : 9,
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


export default {
  BUTTONTYPE,
  BtnStyle,
  MButton,
}