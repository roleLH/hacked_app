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
      for(let j = 0; j <this.width; j++) {
        this.grid[i][j] = puzzleInfo.grid[i][j];
      }
    }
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
  }
}

window.onbeforeunload = function(e) {
  GameState.saveToLocal();
}

window.GameState = GameState;
export default GameState;