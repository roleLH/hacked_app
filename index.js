import "./src/index"
import "./index.css"
import GCore from "./src/core";
// import GJudgeSystem from './src/judge_system';
import MarkdownIt from "markdown-it"
// import Exam from "./exam.js";

let md = new MarkdownIt({
    html: true,
    xhtmlOut: true
});

/**
 * @param {DocumentFragment} doc 
 */
function processDoc(doc) {
    let div = doc.children[0];
    let curDoc = [];
    for(let i = 0; i < div.children.length; i++) {
        let child = div.children[i];
        curDoc.push(child);
    }

    return curDoc;
}


class Story {
  constructor() {
    this.story = [];
    this.curLine = 0;
    this.id = null;
    this.time = null;

    this.questions = [];
    this.curQuestionIdx = 0;
    this.finished = false;
  }


  nextLine() { this.curLine++; }
  getCurLine() {
    if(this.finished) {
      return;
    }
    return this.story[this.curLine];
  }

  getLastLine() {
    return this.story[this.curLine-1];
  }
  pushLineInfo(info) {
    this.story.push(info); 
  }

  isFinishedAllQuestion() {
    for(let i = 0; i < this.questions.length; i++) {
      if(!GameState.GQuestionManager.isFinished(this.questions[i])) {
        return false;
      }
    }
    return true;
  }

  nextQuestion() { 
    this.curQuestionIdx++; 
    if(this.curQuestionIdx >= this.questions.length) {
      this.curQuestionIdx = this.questions.length - 1;
    }
  }
  getQuestionId() {
    return this.questions[this.curQuestionIdx]
  }
}


class StoryManager {
  constructor() {
    this.storyAllParts = [];

    this.stories = [];
    this.lockedState = [];

    this.curStory = 0;
  }

  reset() {
    this.stories.forEach((story) => {
      this.lockedState[story.id] = 1;
    })
    this.lockedState[0] = 0;
    this.curStory = 0;
  }


  loadStoryFile(url) {

    url = url || "./assets/story.md";
    fetch(url).then((rsp) => {
        return rsp.text();
      }).then((val) => {
        let ret = md.render(val);

        let doc = new DocumentFragment();
        let div = document.createElement("div");
        div.innerHTML = ret;
        doc.appendChild(div);

        this.storyAllParts = processDoc(doc);
        this.parseStories();

        GCore.emit("story_loaded")
      }).catch((e) => {
        console.log(e);
      })
  }

  parseStories() {
    let story = new Story();
    story.id = 0;
    for(let i = 0; i < this.storyAllParts.length; i++) {
      let dom = this.storyAllParts[i];
      let child = dom.children[0];
      if(child && child.nodeName && child.nodeName == "X-DIARY") {
        this.stories.push(story);

        story = new Story();
        story.id = child.id;
        if(!story.id) {
          story.id = 0;
        }
        story.id = Number(story.id)
        story.time = dom.children[1].innerText;

        let str = child.getAttribute("questions");
        if(str) {
          let array = JSON.parse(str);
          story.questions = array; 
        }
      } else {
        story.pushLineInfo(dom);
      }
    } 

    this.stories.push(story);

    this.stories.forEach((story) => {
      this.lockedState[story.id] = 1;
    })
    this.lockedState[0] = 0;
  }

  toSave() {
    let finished = [];
    let lineNums = [];
    this.stories.forEach((story) => {
      if(story.finished) {
        finished[story.id] = true;
      }
      let line = story.getLastLine();
      let child = line && line.children[0];
      if(child && child.nodeName == "X-GAMEPAD") {
        story.curLine--;
      }
      lineNums[story.id] = story.curLine
    });

    return [this.lockedState, finished, lineNums];
  }
  toLoad(data) {
    this.lockedState = data[0];
    for(let i = 0; i < data[0].length; i++) {
      this.stories[i].finished = data[1][i];
      this.stories[i].curLine = data[2][i];
    }
  }
  unlockStory(id) {
    this.lockedState[id] = 0;
  }
  islocked(id) {
    return this.lockedState[id] == 1;
  }
  getStory(id) {
    return this.stories[id];
  }

  setCurStory(story) {
    this.curStory = story;
  }

  getLastStoryId() {
    for(let i = 0; i < this.lockedState.length; i++) {
      if(this.islocked(i)) {
        return i - 1;
      }
    }
    return this.lockedState.length - 1;
  }
  
}


class QuestionManager {
  constructor() {
    this.questions = [];
    this.finished = [];
  }

  reset() {
    this.finished = [];
  }

  toSave() {
    return this.finished;
  }
  toLoad(data) {
    this.finished = data;
  }

  getQuestionInfo(id) {
    return this.questions[id];
  }

  finishQuestion(id) {
    this.finished[id] = 1;
  }
  isFinished(id) {
    return this.finished[id] == 1;
  } 

  loadQuestionFile(url) {
    url = url || "./assets/questions.json";
    fetch(url).then((rsp) => {
      return rsp.text();
    }).then((val) => {
      let data = JSON.parse(val);
      data.forEach((info) => {
        this.questions[info.id] = info;
      })

      GCore.emit("question_loaded");
    }).catch((e) => {
      console.log(e);
    })
  }
}

function is_neighbor(pos, x, y) {
  if(pos[0] -1 == x && pos[1] == y) {
    return true;
  }
  if(pos[0] +1 == x && pos[1] == y) {
    return true;
  }
  if(pos[0] == x && pos[1] -1 == y) {
    return true;
  }
  if(pos[0] == x && pos[1] +1 == y) {
    return true;
  }
  return false;
}

const RULES = {
  default : {
    onclick: function(grid, x, y) {
      let val = grid[x][y];
      if(val == -1) { return false; }
      if(val == 0) {
        grid[x][y] = 1;
      } else {
        grid[x][y] = 0;
      }
      return true;
    },
  },
  flip_side : {
    onclick: function(grid, x, y) {
      let ret = false;
      ret = RULES.default.onclick(grid, x, y) || ret;
      if(x > 0) ret = RULES.default.onclick(grid, x-1, y) || ret;
      if(x < grid.length - 1) ret = RULES.default.onclick(grid, x+1, y) || ret;
      if(y > 0) ret = RULES.default.onclick(grid, x, y-1) || ret;
      if(y < grid[0].length - 1) ret = RULES.default.onclick(grid, x, y+1) || ret;

      return ret;
    }
  }, 
  one_line : {
    history:[],
    onclick: function(grid, x, y) {
      let val = grid[x][y];
      if(val == -1) { return false; }
      if(val == 0) {
        let last = this.history[this.history.length -1];
        if(is_neighbor(last, x, y)) {
          grid[x][y] = 1;
          this.history.push([x, y]);
          return true;
        }
      } else {
        let idx = -1;
        for(let i = 0; i < this.history.length; i++) {
          let pos = this.history[i];
          if(idx != -1) {
            grid[pos[0]][pos[1]] = 0;
          }
          if(pos[0] == x && pos[1] == y) { idx = i; }
        }
        if(idx != -1) {
          this.history.splice(idx + 1);
        }
        return true;
      }
    },
    reset_state: function(first_pos) {
      this.history = [first_pos];
    }
  }
}

class Nonogram {
  constructor(info) {
    this.width = 1;
    this.height = 1;
    this.puzzle = null;
    this.grid = null;
    this.doms = {
      container: null,
      row: null,
      col: null,
    };
    if(info) {
      this.loadPuzzle(info);
    }
  }

  loadPuzzle(puzzleInfo) {
    this.width = puzzleInfo.width;
    this.height = puzzleInfo.height;
    this.puzzle = puzzleInfo;

    let start_pos = null;
    this.grid = [];
    for(let i = 0; i < this.height; i++) {
      this.grid[i] = new Array(this.width).fill(0);
      for(let j = 0; j <this.width; j++) {
        this.grid[i][j] = puzzleInfo.grid[i][j];

        if(puzzleInfo.rule == "one_line") {
          if(puzzleInfo.grid[i][j] == 1) {
            start_pos = [i, j]
          }
        }
      }
    }
    RULES.one_line.reset_state(start_pos);
  }

  reset() {
    this.loadPuzzle(this.puzzle);
  }

  copyGrid() {
    let copy = [];
    for(let i = 0; i < this.height; i++) {
      copy[i] = new Array(this.width).fill(0);
      for(let j = 0; j <this.width; j++) {
        copy[i][j] = this.grid[i][j];
      }
    }

    return copy;
  }

  checkResult() {
    let grid = this.grid;
    let row = this.puzzle.row;
    let col = this.puzzle.col;
    let height = this.height;
    let width = this.width;

    for (let i = 0; i < height; i++) {
      let sum = 0;
      for(let j = 0; j < width; j++) {
        if(grid[i][j] != -1) {
          sum += grid[i][j]; 
        }
      }
      if(sum != col[i] && col[i] != -1) {
        return false;
      }
    }

    for (let i = 0; i < width; i++) {
      let sum = 0;
      for(let j = 0; j < height; j++) {
        if(grid[j][i] !== -1) {
          sum += grid[j][i];
        } 
      }
      if(sum != row[i+1] && row[i+1] != -1) {
        return false;
      }
    }

    return true;
  }

  onclick(row, col) {
    if(!this.puzzle.rule) {
      return RULES.default.onclick(this.grid, row, col);
    }
    return RULES[this.puzzle.rule].onclick(this.grid, row, col);
  }
}



const GNonopram = new Nonogram();
const GStoryManager = new StoryManager();
const GQuestionManager = new QuestionManager();
// GQuestionManager.loadQuestionFile();

const GAME_STATE = {
  main : 0,
  diaries : 1,
  diaryinfo : 2,
  question : 3,
  gaming : 4,
};

const GameState = {
  GStoryManager,
  GQuestionManager,
  GNonopram,
  GAME_STATE,
  state: GAME_STATE.main,
  data: null,

  switchGameState: function(state) {
    GameState.state = state;
    GCore.emit("switch_state", state);
  },

  saveToLocal: function() {
    let data = {
      storyManager : GameState.GStoryManager.toSave(),
      questionManager : GameState.GQuestionManager.toSave(),
    }
    data = JSON.stringify(data);
    localStorage.setItem("hacked_app", data);
  },

  loadFromLocal: function() {
    let data = localStorage.getItem('hacked_app');
    if(!data) {
      return;
    }
    GameState.data = data;
    data = JSON.parse(data);
    GameState.GStoryManager.toLoad(data.storyManager);
    GameState.GQuestionManager.toLoad(data.questionManager);
  },

  resetGameState: function() {
    GameState.GStoryManager.reset();
    GameState.GQuestionManager.reset();
  }
}

window.onbeforeunload = function(e) {
  GameState.saveToLocal();
}

window.GameState = GameState;
export default GameState;