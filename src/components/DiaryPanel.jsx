import React, { useEffect, useState, createRef } from "react";
import GameState from "../..";


function DiaryInfo(props) {
  let story = props.story
  const ref = createRef();
  const [lineNum, setLineNum] = useState(0);
  const [position, setPosition] = useState(0);

  useEffect(() =>{
    const dom = ref.current;
    story.story.forEach((line) => {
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
    // setPosition(targetPosition);
    dom.parentElement.scrollTop = (targetPosition);
    // dom.scrollIntoView({ behavior: 'auto' });
  }, [lineNum])

  const nextLine = () => {
    let line = story.getCurLine();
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
        <div>{lineNum}</div>
        <div class="page-content" ref={ref}>
          
        </div>
      </div>
}


function DiaryPanel(props) {
  const [curStoryId, setStoryId] = useState(0);

  let items = [];
  props.stories.forEach((story) => {
    items.push(<div className={"page " + (curStoryId == story.id ? "active" : "")}>
      <DiaryInfo story={story}></DiaryInfo>
    </div>);
  });
  
  return <div class="pagination-container">
	<div class="page-indicator">{`${curStoryId} / ${props.stories.length}`}</div>
		<button class="dr-btn prev"
    onClick={() =>{
      setStoryId(curStoryId-1);
    }}
  >←</button>
	<button class="dr-btn next" onClick={() => {
    setStoryId(curStoryId+1);
  }}>→</button>

	<div class="pages-wrapper" style={{transform: `translateX(-${curStoryId * 100}%)`}}>
			{items};
	</div>
	
</div>
}


export default DiaryPanel;