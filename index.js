import "./src/index"
import "./index.css"
import GCore from "./src/core";
import GJudgeSystem from './src/judge_system';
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
  }


  nextLine() { this.curLine++; }
  getCurLine() {
    return this.story[this.curLine];
  }
  pushLineInfo(info) {
    this.story.push(info); 
  }

  isFinished() {
    for(let i = 0; i < this.questions.length; i++) {
      if(!GameState.GQuestionManager.isFinished(this.questions[i])) {
        return false;
      }
    }
    return true;
  }
}


class StoryManager {
  constructor() {
    this.storyAllParts = [];

    this.stories = [];
    this.lockedState = [];
  }


  loadStoryFile(url) {

    url = url || "./dist/story.md";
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

    for(let i = 0; i < this.storyAllParts.length; i++) {
      let dom = this.storyAllParts[i];
      let child = dom.children[0];
      if(child && child.nodeName && child.nodeName == "X-DIARY") {
        this.stories.push(story);

        story = new Story();
        story.id = child.id;
        story.time = dom.children[1].innerText;
      } else {
        story.pushLineInfo(dom);
      }
    } 

    this.stories.push(story);
  }

  toSave() {
    return JSON.stringify(this.lockedState);
  }
  unlockStory(id) {
    this.lockedState[id] = 1;
  }
  islocked(id) {
    return this.lockedState[id] == 1;
  }
  
}


class QuestionManager {
  constructor() {
    this.questions = [];
    this.finished = [];
  }

  toSave() {
    return JSON.stringify(this.finished);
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
    url = url || "./dist/questions.json";
    fetch(url).then((rsp) => {
      return rsp.text();
    }).then((val) => {
      let data = JSON.parse(val);
      this.questions = data;

      GCore.emit("question_loaded");
    }).catch((e) => {
      console.log(e);
    })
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

    this.grid = [];
    for(let i = 0; i < this.height; i++) {
      this.grid[i] = new Array(this.width).fill(0);
    }
  }

  reset() {
    this.loadPuzzle(this.puzzle);
  }

  copyGrid() {
    let copy = Object.assign({}, this.grid);
    // for(let i = 0; i < this.height; i++) {
    //   copy[i] = Object.assign({}, this.grid[i]);
    // }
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
        sum += grid[i][j]; 
      }
      if(sum != col[i]) {
        return false;
      }
    }

    for (let i = 0; i < width; i++) {
      let sum = 0;
      for(let j = 0; j < height; j++) {
        sum += grid[j][i]; 
      }
      if(sum != row[i+1]) {
        return false;
      }
    }

    return true;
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
};

const GameState = {
  GStoryManager,
  GQuestionManager,
  GNonopram,
  GAME_STATE,
  state: GAME_STATE.main,

  switchGameState: function(state) {
    GameState.state = state;
    GCore.emit("switch_state", state);
  },
}

window.GameState = GameState;
export default GameState;