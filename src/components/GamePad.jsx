import React, { useState, useEffect, useCallback, createRef } from 'react';
import { createRoot } from 'react-dom/client';
import GameState from "../..";
import GCore from '../core';
import Toast from './Toast';


function InfoLEDCell(props) {
  let leds = [];
  for(let i = 0; i < props.size; i++) {
    leds.push(<div className={'led-cell ' + props.i}></div>);
  }

  return <div className={'grid-cell-2 ' + props.i}>
    {leds}
  </div>
}


function RowUI (props) {
  let size = props.size;
  let info = props.info;

  let items = [];
  for(let i = 0; i < size; i++) {
    let led = <div className='grid-cell-2' />;
    if(info[i] != 0) {
      led = <InfoLEDCell size={info[i]} i="row" />
    }
    items.push(led);
  }

  return <div className="row-info" style={{gridTemplateColumns:`repeat(${size}, 1fr)`}}>{items}</div>
}

function ColUI(props) {
  let size = props.size;
  let info = props.info;

  let items = [];
  for(let i = 0; i < size; i++) {
    let led = <div className='grid-cell-2' />;
    if(info[i] != 0) {
      led = <InfoLEDCell size={info[i]} i="col" />
    }
    items.push(led);
  }
  return <div className="col-info">{items}</div>
}



function NonogramUI(props) {

  const ref = createRef();
  const nonogram = GameState.GNonopram;
  const [shake, setShake] = useState(false);
  const info = GameState.GQuestionManager.getQuestionInfo(props.questionId);
  const [_grid, setGrid] = useState(nonogram.copyGrid());

  useEffect(() => {
    setGrid(nonogram.copyGrid());
  }, [props.questionId]);

  useEffect(() => {
    GCore.on("submit_error", () => {
        setShake(true);
    });
    GCore.on("reset_question", () => {
      setGrid(nonogram.copyGrid());
    })

  }, []);

  let createGrid = () => {
    let cells = [];
    let grid = info.grid;
    for (let row = 0; row < info.height; row++) {
      for (let col = 0; col < info.width; col++) {
        let style = "grid-cell";
        if (grid[row][col] === -1) {
            style += ' banned';
        }
        if(_grid[row][col] === 1) {
          style += " filled";
        }

        let cell = <div className={style}
          data-row = {row}
          data-col = {col}
          onClick={() => {
            const currentValue = grid[row][col];
            if(currentValue === -1) {
              return;
            }

            if (nonogram.grid[row][col] === 1) {
              nonogram.grid[row][col] = 0;
            } else {
              nonogram.grid[row][col] = 1
            }

            setGrid(nonogram.copyGrid());
          }}
        ></div>;
        cells.push(cell);
      }
    }
    return <div ref={ref} className="grid-container" style={{gridTemplateColumns: `repeat(${nonogram.width}, 1fr)`}}>
      {cells}
    </div>
  }



  return <div className= {'nonogram-anim' + " " + props.anim} onAnimationEnd={props.onAnimationEnd}>
    <div className={"nonogram-main" + (shake ? " shake" : "") }
      onAnimationEnd={(e) => {
        setShake(false);
      }}
    >
      <RowUI size={info.width + 1} info={info.row}></RowUI>
      <div className="nonogram-pad">
        <ColUI size={info.height} info={info.col}></ColUI>
        {createGrid()}
      </div>
    </div>
    
  </div>
}

function ProgressBar(props) {
  let rate = `${props.cur / props.max * 100}%`;
  return <div id="progress-bar" class="dark-progress-bar">
          <div class="progress-fill" style={{width: rate}}></div>
          {/* <div class="progress-glow"  ></div> */}
        </div>;
}


function Hit(props) {
    return <div >
      <div className='popup-title'>提示</div>
      <p className='popup-text'>横/竖着点亮对应数量的方格</p> 
    </div>
}

function Accepted() {
  return <div className='popup-title' style={{color:"var(--code-comment)"}}>Accepted!</div>
}
function Wrong() {
  return <div className='popup-title' style={{color:"var(--error-color)"}}>Wrong Answer!</div>
}

/**
 * 
 * @param {*} props 
 * @returns 
 */

function GamePad(props) {
  let story = props.story;
  const [questionId, setQueationId] = useState(story.getQuestionId());
  const [anim, setAnim] = useState("");
  const [process, setProcess] = useState(story.curQuestionIdx);
  const info = GameState.GQuestionManager.getQuestionInfo(story.getQuestionId());
  if(info) {
    GameState.GNonopram.loadPuzzle(info);
  }

  return <div className='content'>
          <ProgressBar cur={process} max={story.questions.length}></ProgressBar>
          <NonogramUI questionId = {questionId} anim={anim} onAnimationEnd = {(e) => {
            if(e.animationName == "scalein") {

            } else if(e.animationName == "scaleout") {
              setAnim("enter");
            } else {

            }
          }}></NonogramUI>
  
        <div class="function-buttons">
          <button className="dr-btn"
            onClick={() => {
              let ret = GameState.GNonopram.checkResult();
              if(ret) {
                GameState.GQuestionManager.finishQuestion(questionId);
                GCore.emit("toast", <Accepted/>);
                if(story.isFinishedAllQuestion()) {
                  //TODO:
                  setProcess(story.questions.length);
                  setTimeout(() => {
                    GameState.switchGameState(GameState.GAME_STATE.diaries);
                  }, 500);
                } else {
                  story.nextQuestion();
                  setQueationId(story.getQuestionId());
                  setProcess(story.curQuestionIdx);
                  setAnim("quit");
                  const info = GameState.GQuestionManager.getQuestionInfo(story.getQuestionId());
                  if(info) {
                    GameState.GNonopram.loadPuzzle(info);
                  }
                  GCore.emit("reset_question");

                }
              } else {
                GCore.emit("submit_error");
                GCore.emit("toast", <Wrong/>);
              }
            }}>提交</button>
            <button className="dr-btn" onClick={() => {

              GameState.GNonopram.reset();
              GCore.emit("reset_question");
            }}>重置</button>
            <button className='dr-btn' onClick={() => {
              GCore.emit("toast", <Hit/>)
            }}>
              提示
            </button>
        </div>
  </div>
}


class XGamePad extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    // let boxContainer = document.createElement("div");
    // this.appendChild(boxContainer);
    // let id = this.id;
    // let story = GameState.GStoryManager.getStory(id);
    // if(!story) {
    //   console.log("not found story", id);
    //   return;
    // }

    // const cr = createRoot(boxContainer);
    // cr.render(<GamePad story= {story}/>);
  }
}
customElements.define("x-gamepad", XGamePad);

export default GamePad