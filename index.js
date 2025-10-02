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
  pushLineInfo(info) {
    this.story.push(info); 
  }

  isFinished() {
    for(let i = 0; i < this.questions.length; i++) {
      if(!GQuestionManager.isFinished(this.questions[i])) {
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
        story.time = dom.children[1];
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

  finishQuestion(id) {
    this.finished[id] = 1;
  }
  isFinished(id) {
    return this.finished[id] == 1;
  } 
}


const GStoryManager = new StoryManager();
GStoryManager.loadStoryFile();
window.GStoryManager = GStoryManager;

const GQuestionManager = new QuestionManager();
export default GStoryManager;