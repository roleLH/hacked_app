import React, { useEffect, useState } from "react";

const FUNC_NAMES = [
  "func_1", "func_2", "func_3", "func_4",
  "func_5", "func_6", "func_7", "func_8",
  "func_9", "func_10", "func_11", "func_12",
  "func_13", "func_14", "func_15", "func_16",
];


const FUNC_TOKENS = [
  {
    value: "function",
    type: "symbol",
  }, {
    value: "",
    type: "empty",
  }, {
    value: "then",
    type: "symbol",
  }, {
    type: "next_line",
  }, {
    type: "next_line",
  }, {
    value: "end",
    type: "symbol",
  }

];
function FunctionButtons(props) {
  let btns = [];
  if(props.enableFuncDefine) {
    btns.push(<button className="" onClick={() => {

    }}>function</button>);
  }
  if(props.funcs) {
    for(let i = 0; i < props.funcs; i++) {
      btns.push(<button>
 
      </button>);
    }
  }
  if(props.enableCustom) {
    FUNC_NAMES.forEach((name) => {
      btns.push(<button className="dr-btn"
        onClick={() => {

        }}
      >{name}</button>);
    });
  }


  return <div>
      {btns}
  </div>
}

export default FunctionButtons;


// function func(a, b, c) then 
// 
// end