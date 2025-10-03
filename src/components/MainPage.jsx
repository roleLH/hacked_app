import React, { useState, useEffect, useCallback, createRef } from 'react';
import GameState from "../..";
import GCore from '../core';



    <div class="popup-backdrop" id="popupBackdrop">
        <div class="popup-content" id="popupContent">
            <h3 class="popup-title">褪色的记忆</h3>
            <p class="popup-text">
                阳光穿过树叶的缝隙，在地面投下斑驳的光影。远处传来模糊的琴声，像是从很久以前的时光里飘来。你站在街角，看着行人匆匆走过，却想不起自己要去往哪里。
            </p>
            <div class="popup-actions">
                <button class="close-btn" id="closeBtn">关闭</button>
            </div>
        </div>
    </div>


function About(props) {

  return <div className={'popup-backdrop'+ (props.show ? " active" : "") } onClick={() => {
    if(props.close) {
      props.close();
    }
  }}>
    <div className='popup-content'>
      <div className='popup-title'>关于</div>
      <p className='popup-text'>玩的开心</p>
    </div>
  </div>
}



function MainPage(props) {

  const [aboutShow, setAboutShow] = useState(false);

  return <div className="container">
        <h1 className="title">学姐的谜题</h1>
        
        <div class="menu">
            <div class="menu-item" id="new-game"
              onClick={() => {
                GameState.switchGameState(GameState.GAME_STATE.diaries)
                // GameState.switchGameState(GameState.GAME_STATE.question);
              }}
            >新游戏</div>
            <div class="menu-item" id="load-game"
              onClick={() => {

              }}
            >加载游戏</div>
            <div class="menu-item" id="about"
              onClick={() => {
                setAboutShow(true);
              }}
            >关于</div>
        </div>
        <footer className='footer' onClick={() => {

        }}>赞美月亮</footer>

        <About show ={aboutShow} close = {() => {
          setAboutShow(false);
        }}></About>
    </div>
}


export default MainPage