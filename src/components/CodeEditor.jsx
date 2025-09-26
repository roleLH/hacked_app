import React, { useEffect, useState } from "react";
import "./codeeditor.css"

const CODETYPE_STYLE = {
  number : "text-code-number",
  varible : "text-code-variable",
  function : "text-code-function",
  symbol : "text-code-keyword",
  input : "text-code-variable",
}
const DEFAULT_STYLE = CODETYPE_STYLE.symbol;

function CodeType2Style(type) {
  let style = CODETYPE_STYLE[type]
  if(!style) {
    return DEFAULT_STYLE;
  }  
  return style;
}

/**
 *  token = {value, type}
 * @param {*} props 
 * @returns 
 */
function CodeLine(props) {
  let tokens = props.lineTokens;
  let line = tokens.map((token) => {
    if(!token.type) {
      return token.value;
    }
    return <span className={CodeType2Style(token.type)}>{token.value}</span>
  });

  return <div className="code-line" line-num={props.lineNum}>
    {line}
  </div>
}

function CodeEditor(props) {
  let allLines = props.allLines;
  if(!allLines) {
    return <></>;
  }

  let lines = [];
  for(let i = 0; i < allLines.length; i++) {
    lines.push(<CodeLine lineTokens={allLines[i]}
      lineNum={i}
    ></CodeLine>);
  }
  return <div className="code-display code-container">
    {lines};
  </div>
}


export default CodeEditor;