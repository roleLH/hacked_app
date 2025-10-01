import React, { useEffect, useState } from "react";
import "./codeeditor.css"

const CODETYPE_STYLE = {
  number : "text-code-number",
  variable : "text-code-variable",
  function : "text-code-function",
  symbol : "text-code-keyword",
  input : "text-code-variable",
}
const DEFAULT_STYLE = CODETYPE_STYLE.symbol;

function CodeType2Style(type) {
  let style = CODETYPE_STYLE[type.str]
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
  let line = [];
  for(let i = 0; i < tokens.length; i++) {
    let token = tokens[i];
    if(!token.type) {
      line.push(token.value);
    } else {
      line.push(<span className={CodeType2Style(token.type) + " line-node"}>{token.value}</span>);
      let nextToken = tokens[i+1];
      if(!nextToken || token.value == "(" || token.value == "[" || token.value == "{") {
        // pass 
      }else if(nextToken.value == "," || nextToken.value == ")" || nextToken.value == "]" || nextToken.value == "}") {
        //pass
      } else {
        line.push(<span> </span>);
      }
    }
  }

  return <div className="code-line" line-num={props.lineNum}>
    {line}
  </div>
}

let lastNode = null;
function CodeEditor(props) {
  let allLines = props.allLines;
  if(!allLines) {
    return <></>;
  }

  const handleClick = (e) => {
    const targetNode = e.target;
    if(targetNode == lastNode) {
      return;
    }
    if(lastNode) {
      lastNode.classList.toggle("active");
    }
    targetNode.classList.toggle("active");
    lastNode = targetNode
  }

  let lines = [];
  for(let i = 0; i < allLines.length; i++) {
    lines.push(<CodeLine lineTokens={allLines[i]}
      lineNum={i}
    ></CodeLine>);
  }
  return <div className="code-display code-container"
    onClick={handleClick}>
    {lines}
  </div>
}


export default CodeEditor;