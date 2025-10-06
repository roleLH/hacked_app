import React, { useEffect, useState, createRef } from "react";
import GameState from "../..";
import GCore from "../core";


let num = 0;
function DiaryInfo(props) {
  let story = props.story
  const ref = createRef();
  const [lineNum, setLineNum] = useState(story.curLine);
  const [hitShow, setHitShow] = useState(lineNum <= 0);

  useEffect(() =>{
    const dom = ref.current;
    let lineNum = 0;
    story.story.forEach((line) => {
      if(story.finished || lineNum < story.curLine) {
        line.classList.add('revealed');
        lineNum++;
      }
      dom.appendChild(line);
    });
  }, []);
  useEffect(() => {
    let dom = ref.current;

    const viewerHeight = dom.parentElement.offsetHeight;
    const latestItem = story.getCurLine();
    if(!latestItem) {
      return;
    }
    const itemHeight = latestItem.offsetHeight;
    const targetPosition = latestItem.offsetTop - (viewerHeight / 2) + (itemHeight / 2);
    dom.parentElement.scrollTop = (targetPosition);

    if(lineNum > 0) {
      setHitShow(false);
    }

  }, [lineNum])

  const nextLine = () => {
    console.log(num++);
    if(GameState.state == GameState.GAME_STATE.gaming) {
      return;
    }
    let line = story.getCurLine();
    if(!line) {
      story.finished = true;
      if(props.setStoryId) {
         props.setStoryId((story.id || 0)+1);
         GameState.GStoryManager.unlockStory(story.id+1);
         GameState.saveToLocal();
      }
      return;
    }
    let child = line.children[0];
    if(child && child.nodeName == "X-GAMEPAD") {
      GameState.GStoryManager.setCurStory(story);
      GameState.switchGameState(GameState.GAME_STATE.gaming);
    }
    story.nextLine();
    if(line) {
      setTimeout(() => {
        line.classList.add('revealed');
      }, 50);
      setLineNum(story.curLine);
    }
  };

  return <div class="page-content-wrapper" onClick={nextLine} >
        <h2 class="page-title">{story.time}</h2>
        {/* <div>{lineNum}</div> */}
        <div className="hit-text" hidden={!hitShow}>点击屏幕显示内容...</div>
        <div class="page-content" ref={ref}>
          
        </div>
        
      </div>
}


function DiaryPanel(props) {
  const [curStoryId, setStoryId] = useState(GameState.GStoryManager.getLastStoryId());

  let items = [];
  props.stories.forEach((story) => {
    items.push(<div className={"page " + (curStoryId == story.id ? "active" : "")}>
      <DiaryInfo story={story} setStoryId={(storyid) => {
        if(storyid < props.stories.length) {
          setStoryId(storyid)
        } else {
          GameState.switchGameState(GameState.GAME_STATE.main)
        }
      }}></DiaryInfo>
    </div>);
  });
  
  return <div class="pagination-container">
	<div class="page-indicator">{`${curStoryId} / ${props.stories.length - 1}`}</div>
		<button class="dr-btn prev"
    onClick={() =>{
      if(curStoryId-1 < 0) {
        return;
      }
      setStoryId(curStoryId-1);
    }}
  >←</button>
	<button class="dr-btn next" onClick={() => {
      // if(GameState.GStoryManager.islocked(curStoryId + 1)) {
      //   GCore.emit("toast", "请先完成本节!");
      //   return;
      // }
      setStoryId(curStoryId+1);
  }}>→</button>

	<div class="pages-wrapper" style={{transform: `translateX(-${curStoryId * 100}%)`}}>
			{items}
	</div>
	
</div>
}


export default DiaryPanel;