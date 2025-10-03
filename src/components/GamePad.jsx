import React, { useState, useEffect, useCallback, createRef } from 'react';
import GameState from "../..";
import GCore from '../core';



function RowUI (props) {
  let size = props.size;
  let info = props.info;

  let items = [];
  for(let i = 0; i < size; i++) {
    items.push(<div className="grid-cell-2">{info[i] == 0 ? "" : info[i]}</div>);
  }

  return <div className="row-info" style={{gridTemplateColumns:`repeat(${size}, 1fr)`}}>{items}</div>
}

function ColUI(props) {
  let size = props.size;
  let info = props.info;

  let items = [];
  for(let i = 0; i < size; i++) {
    items.push(<div className="grid-cell-2">{info[i] == 0 ? "" : info[i]}</div>);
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
    
    {/* <button onClick={() => {
      let ret = nonogram.checkResult();
      console.log(ret);
      if(ret) {
        setInfo(TEST_INFO2 == info ? TEST_INFO : TEST_INFO2)
      } else {
        setShake(true);
      }
      
    }}>check result</button> */}
  </div>
}

function ProgressBar(props) {
  
  return <div id="progress-bar" class="dark-progress-bar">
          <div class="progress-fill" ></div>
          <div class="progress-glow" ></div>
        </div>;
}


/**
 * 
 * @param {*} props 
 * @returns 
 */

function GamePad(props) {
  let questions = props.story.questions;
  const [questionId, setQueationId] = useState(0);
  const [anim, setAnim] = useState("");
  const info = GameState.GQuestionManager.getQuestionInfo(questionId);
  if(info) {
    GameState.GNonopram.loadPuzzle(info);
  }

  return <div className='content'>
        <div class="upper-section">
          <div class="game-status">
              <div class="status-item"></div>
          </div>
          <ProgressBar></ProgressBar>
          <NonogramUI questionId = {questionId} anim={anim} onAnimationEnd = {(e) => {
            if(e.animationName == "scalein") {

            } else if(e.animationName == "scaleout") {
              setAnim("enter");
              let id = questionId+1;
              id = (id >= questions.length ? 0 : id);
              setQueationId(id);

            } else {

            }
          }}></NonogramUI>
          <button className="dr-btn" onClick={() => {
            let id = questionId+1;
            id = (id >= questions.length ? 0 : id);
            setAnim("quit");
          }}>next</button>
        </div>
        <div class="lower-section">
          <button className="dr-btn"
            onClick={() => {
              let ret = GameState.GNonopram.checkResult();
              if(ret) {

              } else {
                GCore.emit("submit_error");
              }
            }}>提交</button>
            <button className="dr-btn" onClick={() => {

              GameState.GNonopram.reset();
              GCore.emit("reset_question");
            }}>重置</button>
        </div>
  </div>
}

export default GamePad