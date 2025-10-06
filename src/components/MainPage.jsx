import React, { useState, useEffect, useCallback, createRef } from 'react';
import GameState from "../..";
import GCore from '../core';

function About(props) {

  return <div className={'popup-backdrop'+ (props.show ? " active" : "") } onClick={() => {
    if(props.close) {
      props.close();
    }
  }}>
    <div className='popup-content'>
      <div className='popup-title'>关于</div>
      <p className='popup-text'>长话短说, 故事背景不重要</p> 
      <p className='popup-text'>解密部分是数织变体, 希望你能喜欢 :) </p>
      <p className='popup-text'>PS: 欢迎有趣的任何想法.</p>
    </div>
  </div>
}

function isWechat() {
  const ua = window.navigator.userAgent.toLowerCase();
  return ua.match(/MicroMessenger/i) === 'micromessenger';
}

function MainPage(props) {

  const [aboutShow, setAboutShow] = useState(false);

  return <div className="container">
        <h1 className="title">泛黄的日记</h1>
        
        <div class="menu">
            <div class="menu-item" id="new-game"
              onClick={() => {
                GameState.resetGameState();
                GameState.switchGameState(GameState.GAME_STATE.diaries)
                // GameState.switchGameState(GameState.GAME_STATE.question);
              }}
            >新游戏</div>
            <div class="menu-item" id="load-game"
              onClick={() => {
                if(isWechat()) {
                  GCore.emit("toast", "微信localStorage用不了捏...")
                  return 
                }
                GameState.loadFromLocal();
                GameState.switchGameState(GameState.GAME_STATE.diaries)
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