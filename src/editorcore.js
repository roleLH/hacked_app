import { BUTTONTYPE, MButton } from "./components/MButton";

/**
 * 
 * @param {string} val 
 * @param {string} type 
 * @returns 
 */
function make_token(val, type) {
  return {
    value:val,
    type: type,
  }
}

const IF_TOKEN = ["if", "then", "end"]
const FOR_TOKEN = ["for", "do", "end"]
const WHILE_TOKEN = ["while", "do", "end"]

class EditorCore {
  constructor() {
    this.lines = [];
    this.lines[0] = [];

    this.cursor = [0, 0];
  }

  changeCursorPosition(x, y) {
    if(x) {
      this.cursor[0] = x;
    }
    if(y) {
      this.cursor[1] = y;
    }
  }

  
  // if for while 只能在空行插入
  pushIfWhileForToken(tokenValue) {
    let info = IF_TOKEN;
    if(tokenValue == "for") {
      info = FOR_TOKEN;
    } else if(tokenValue == "while") {
      info = WHILE_TOKEN;
    }
    let Y = this.cursor[1];
    let line = this.lines[Y];
    if(!line) {
      line = this.lines[Y] = [];
    }
    if(line.length > 0) {
      console.log(Y, " is not empty line");
      return false;
    }
    line.push({value : info[0], type : BUTTONTYPE.symbol });
    line.push({value : info[1], type : BUTTONTYPE.symbol, insert: false });
    this.lines.splice(Y+1, 0, [], []);
    line = this.lines[Y+2];
    line.push({value: info[2], type: BUTTONTYPE.symbol, insert: false});

    this.changeCursorPosition(this.cursor[0] + 1);
    return true;
  }



  pushTokenByButtonInfo(btnInfo) {
    if(btnInfo.value == "if" || btnInfo.value == "for" || btnInfo.value == "while") {
      return this.pushIfWhileForToken(btnInfo.value);
    }

    let X = this.cursor[0];
    let Y = this.cursor[1];

    let line = this.lines[Y];
    if(!line) {
      line = this.lines[Y] = [];
    }
    line.splice(X, 0, {value: btnInfo.value, type: btnInfo.type});

    this.changeCursorPosition(X + 1);
    return true;
  }

  removeToken() {
    
  }

  getAllLines() {
    return [...this.lines];
  }
}




let GEditorCore = new EditorCore();
window.GEditorCore = GEditorCore // for test
export default GEditorCore;