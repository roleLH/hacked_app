import "./src/index"
import "./index.css"




class Story {
  constructor() {
    this.story = [];
    this.curLine = 0;
  }

  nextLine() { this.curLine++; }
}