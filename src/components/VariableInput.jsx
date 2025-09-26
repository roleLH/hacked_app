import React, { useEffect, useState } from "react";
import * as MButton from "./MButton"

let BTN_VALUES = ["var_a", "var_b", "var_c", "var_d", 
  "var_e", "var_f", "var_g", "var_h",
  "var_i", "var_g", "var_k", "var_l",
  "var_m", "var_n", "var_o", "var_p",
];
const VAR_STYLE = MButton.BUTTONTYPE.variable.style

function VariableInput(props) {

  let btns = BTN_VALUES.map((val) => {
    return <button className={`dr-btn ${VAR_STYLE}`}
      onClick={() => {
        if(props.onVarInput) {
          props.onVarInput(val);
        }
      }}
    >{val}</button>
  });

  return <div className="vars-grid">
      {btns}
  </div>;
}


export default VariableInput;