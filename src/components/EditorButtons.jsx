import React, { useEffect, useState } from "react";
import * as MButton from "./MButton"
import NumberInput from "./NumberInput"
import VariableInput from "./VariableInput"
import GCore from "../core";

const BUTTONTYPE = MButton.BUTTONTYPE
const BtnStyle = MButton.BtnStyle


const NUMBER_NEXT_TOKEN = [
  ["+", "-", "*", "/",],
  ["==", "<", ">", "~=",],
  ["and", "or", ","],
];
const VARIABLE_NEXT_OTKEN = [
  ["+", "-", "*", "/",],
  ["==", "<", ">", "~=",],
  ["(", "[", "=",],
  ["and", "or", ","],
];

// ( )
const PARENTHESES_NEXT_TOKEN = [
  ["+", "-", "*", "/",],
  ["==", "<", ">", "~=",],
  ["and", "or", ","],
]; 

// [ ]
const SQUARE_NEXT_TOKEN = [
  ["+", "-", "*", "/",],
  ["==", "<", ">", "~=",],
  ["and", "or", ",", "[", "="],
];

// { }
const CURLY_NEXT_TOKEN = [
  ["==", "~=", "and", "or", ","]
]; 

// + - * / == ~= < > <= >= and or 
const MATH_SYMBOL_NEXT_TOKEN = [
  ["0", "1", "2", "...",],
  ["input", "var_a", "var_b", ".....",],
  ["func", "(", "-",],
];

// for k,v in ipirs() do end
// for i=0, 10, 1 do end

// func if while return ( {
const LOGIC_SYMBOL_NEXT_TOKEN = [
  ["0", "1", "2", "...",], 
  ["input", "var_a", "var_b", ".....",],
  ["func", ],
  ["{", "(", "-", "not",],
  ["string", "true", "false",],
];

const FOR_SYMBOL_NEXT_TOKEN = [
  ["var_a", "var_b", ".....",],
  ["in"],
];

const IN_SYMBOL_NEXT_TOKEN = [
  ["pairs", "ipairs",],
  // "func"
];

const TRUE_FALSE_NEXT_TOKEN = [
  ["==", "~=", "and", "or", ","],
];
const STRING_NEXT_TOKEN = [
  ["==", "<", ">", "~=",],
  ["..", ","],
];

const DOTDOT_NEXT_TOKEN = [
  ["var_a", "var_b", ".....",],
  ["string", "func"],  
];

const DEFAULT_TOKENS = [
  ["0", "1", "2", "...",], 
  ["input", "var_a", "var_b", ".....",],
  ["func", "if", "while", "for", "return"],
  ["-", "not", "{", "("],
  ["string", "true", "false"]
];

const BUTTON_STATE = {
  default: 0,
  number_input: 1,
  variable_input: 2,
  function_input: 3,
  string_input: 4,

  story_next: 5,
  question_submit: 6,
  max: 9,
}

const ACTIONS = {
  number_input: function(info, props) {
    if(props.setBtnState) {
      props.setBtnState(BUTTON_STATE.number_input);
    }
  },
  variable_input: function(info, props) {
    if(props.setBtnState) {
      props.setBtnState(BUTTON_STATE.variable_input);
    }
  },
  function_input: function(info, props) {
    if(props.setBtnState) {
      props.setBtnState(BUTTON_STATE.function_input);
    }
  },
  stack_push_symbol: function() {},
};

const ALL_BUTTON_INFOS = [
  {value : "0", type: BUTTONTYPE.number, col: 0, next_token: NUMBER_NEXT_TOKEN},
  {value : "1", type: BUTTONTYPE.number, col: 0, next_token: NUMBER_NEXT_TOKEN},
  {value : "2", type: BUTTONTYPE.number, col: 0, next_token: NUMBER_NEXT_TOKEN},
  {value : "...", type: BUTTONTYPE.number, col: 0, action: ACTIONS.number_input, next_token: NUMBER_NEXT_TOKEN},
  
  {value : "input", type: BUTTONTYPE.input, col: 1, next_token: VARIABLE_NEXT_OTKEN},
  {value : "var_a", type: BUTTONTYPE.variable, col: 1, next_token: VARIABLE_NEXT_OTKEN},
  {value : "var_b", type: BUTTONTYPE.variable, col: 1, next_token: VARIABLE_NEXT_OTKEN},
  {value : ".....", type: BUTTONTYPE.variable, col: 1, action: ACTIONS.variable_input, next_token: VARIABLE_NEXT_OTKEN},

  {value : "func", type: BUTTONTYPE.function, col: 2, action: ACTIONS.function_input},
  {value : "if", type: BUTTONTYPE.symbol, col: 2, next_token: LOGIC_SYMBOL_NEXT_TOKEN},

  {value : "for", type: BUTTONTYPE.symbol, col: 2, next_token: FOR_SYMBOL_NEXT_TOKEN},
  {value : "while", type: BUTTONTYPE.symbol, col: 2, next_token: LOGIC_SYMBOL_NEXT_TOKEN},
  {value : "return", type: BUTTONTYPE.symbol, col: 2, next_token: LOGIC_SYMBOL_NEXT_TOKEN},

  {value : "{", type: BUTTONTYPE.symbol, col: 3, next_token: LOGIC_SYMBOL_NEXT_TOKEN, action: ACTIONS.stack_push_symbol},
  {value : "}", type: BUTTONTYPE.symbol, col: 3, next_token: PARENTHESES_NEXT_TOKEN},
  {value : "(", type: BUTTONTYPE.symbol, col: 3, next_token: LOGIC_SYMBOL_NEXT_TOKEN, action: ACTIONS.stack_push_symbol},
  {value : ")", type: BUTTONTYPE.symbol, col: 3, next_token: SQUARE_NEXT_TOKEN},
  {value : "[", type: BUTTONTYPE.symbol, col: 3, next_token: LOGIC_SYMBOL_NEXT_TOKEN, action: ACTIONS.stack_push_symbol},
  {value : "]", type: BUTTONTYPE.symbol, col: 3, next_token: CURLY_NEXT_TOKEN},

  {value : ">", type: BUTTONTYPE.symbol, col: 4, next_token: MATH_SYMBOL_NEXT_TOKEN},
  {value : ">=", type: BUTTONTYPE.symbol, col: 4, next_token: MATH_SYMBOL_NEXT_TOKEN},
  {value : "<", type: BUTTONTYPE.symbol, col: 4, next_token: MATH_SYMBOL_NEXT_TOKEN},
  {value : "<=", type: BUTTONTYPE.symbol, col: 4, next_token: MATH_SYMBOL_NEXT_TOKEN},
  {value : "==", type: BUTTONTYPE.symbol, col: 4, next_token: MATH_SYMBOL_NEXT_TOKEN},
  {value : "~=", type: BUTTONTYPE.symbol, col: 4, next_token: MATH_SYMBOL_NEXT_TOKEN},

  {value : "+", type: BUTTONTYPE.symbol, col: 5, next_token: MATH_SYMBOL_NEXT_TOKEN},
  {value : "-", type: BUTTONTYPE.symbol, col: 5, next_token: MATH_SYMBOL_NEXT_TOKEN},
  {value : "*", type: BUTTONTYPE.symbol, col: 5, next_token: MATH_SYMBOL_NEXT_TOKEN},
  {value : "/", type: BUTTONTYPE.symbol, col: 5, next_token: MATH_SYMBOL_NEXT_TOKEN},

  {value : "..", type: BUTTONTYPE.symbol, col: 6, next_token: DOTDOT_NEXT_TOKEN},
  {value : "=", type: BUTTONTYPE.symbol, col: 6, next_token: LOGIC_SYMBOL_NEXT_TOKEN},
  {value : ",", type: BUTTONTYPE.symbol, col: 6, next_token: LOGIC_SYMBOL_NEXT_TOKEN},
  // {value : ".", type: BUTTONTYPE.symbol, col: 6},

  
  {value : "not", type: BUTTONTYPE.symbol, col: 7, next_token: MATH_SYMBOL_NEXT_TOKEN},
  {value : "and", type: BUTTONTYPE.symbol, col: 7, next_token: MATH_SYMBOL_NEXT_TOKEN},
  {value : "or", type: BUTTONTYPE.symbol, col: 7, next_token: MATH_SYMBOL_NEXT_TOKEN},
  {value : "true", type: BUTTONTYPE.symbol, col: 7, next_token: TRUE_FALSE_NEXT_TOKEN},
  {value : "false", type: BUTTONTYPE.symbol, col: 7, next_token: TRUE_FALSE_NEXT_TOKEN},

  {value : "string", type: BUTTONTYPE.string, col: 8, next_token: STRING_NEXT_TOKEN},
  {value : "in", type: BUTTONTYPE.symbol, col: 8, next_token: IN_SYMBOL_NEXT_TOKEN},
  {value : "pairs", type: BUTTONTYPE.function, col: 8},
  {value : "ipairs", type: BUTTONTYPE.function, col: 8}
];

let ButtonMaps = new Map();
ALL_BUTTON_INFOS.forEach((info) => {
  ButtonMaps.set(info.value, info);
});
const NUMBER_INPUT_TOKEN = ButtonMaps.get("...")
const STRING_INPUT_TOKEN = ButtonMaps.get("string")
const VARIABLE_INPUT_TOKEN = ButtonMaps.get(".....")
const FUNCTION_INPUT_TOKEN = ButtonMaps.get("func")

function MainButtonsPanel(props) {
  
  let nextTokens = DEFAULT_TOKENS;
  let {token, setToken} = props;
  if(token && token.next_token) {
    nextTokens = token.next_token;
  }
  
  let make_column = (tokens) => {
    let btns = [];
    for(let i = 0; i < tokens.length; i++) {
      let tokenName = tokens[i];
      let info = ButtonMaps.get(tokenName);
      btns.push(<button className={"dr-btn "+ info.type.style}
        onClick={() => {
          if(props.onClick) {
            props.onClick(info);
          }
          if(info.action) {
            info.action(info, props);
          }

          setToken(info);
        }}
      >{info.value}</button>);
    }
    return <div className="column"
    >{btns}</div>
  };

  let btns = [];
  for(let i = 0; i < nextTokens.length; i++) {
    btns.push(make_column(nextTokens[i]));
  }

  return <div className="main-button-container">
    <div className="column-layout">
      {btns}
    </div>
    <div className="editor-method column">
      <button className="dr-btn" >
        <i class="fas fa-arrow-left"></i>
      </button>
      <button className="dr-btn">
        <i class="fas fa-level-down-alt"></i>
      </button>
      <button className="dr-btn">
        <i class="fas fa-play"></i>
      </button>
      <button className="hidden-button dr-btn ">

      </button>
    </div>
  </div>

}

//TODO: 需要上层提供上一个token
function EditorButtonsPanel(props) {
  let [buttonState, setBtnState] = useState(BUTTON_STATE.story_next);
  let [token, setToken] = useState();
  useEffect(()=>{
    if(props.onTokenChange && token) {
      props.onTokenChange(token);
    }
  }, [token]);
  useEffect(() => {
    GCore.on("switch_button_state", (state) => {
      setBtnState(state);
    });
  }, []);

  let panel = null;
  if(buttonState == BUTTON_STATE.default) {
    panel = <MainButtonsPanel onClick={(info) => {
      console.log(info.value + " is click...")
    }} 
    setBtnState={setBtnState} 
    token={token}
    setToken={setToken}

    ></MainButtonsPanel>
  } else if(buttonState == BUTTON_STATE.number_input) {
    panel = <NumberInput onNumberInput={(number) => {
      if(number.length > 0) {
        let token = { ...NUMBER_INPUT_TOKEN }
        token.value = number;
        setToken(token);
        setBtnState(BUTTON_STATE.default);
      }else {
        // FIXME: 需要记录上一个token
        setBtnState(BUTTON_STATE.default);
      }

    }}></NumberInput>
  } else if(buttonState == BUTTON_STATE.variable_input) {
    panel = <VariableInput onVarInput={(varStr) => {
      let token = {... VARIABLE_INPUT_TOKEN}
      token.value = varStr;
      setToken(token);
      setBtnState(BUTTON_STATE.default);
    }}></VariableInput>
  } else if(buttonState == BUTTON_STATE.story_next) {
    panel = <div className="story-button-container">
      <button className="dr-btn"
        onClick={() => {
          GCore.emit("story_next_part");
        }}
      >
        <i className="fa fa-chevron-down"></i>
      </button>
      </div>
  } else if(buttonState == BUTTON_STATE.question_submit) {
    panel = <div>
      <button className="dr-btn"
        onClick={() => {
          GCore.emit("submit_question");
        }}
      >提交</button>
    </div>
  }

  return <div className="editor-button-container">
    {panel}
  </div>
}

export default EditorButtonsPanel;

