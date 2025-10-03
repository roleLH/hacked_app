import React, { useState, useEffect, useCallback, createRef } from 'react';
import GameState from "../..";
import GCore from '../core';


function About(props) {

  return <div>
    <p>玩的开心!</p>
  </div>
}



function MainPage(props) {

  return <div class="container">
        <h1 class="title">学姐的谜题</h1>
        
        <div class="menu">
            <div class="dr-btn" id="new-game"
              onClick={() => {
                GameState.switchGameState(GameState.GAME_STATE.question);
              }}
            >新游戏</div>
            <div class="dr-btn" id="load-game"
              onClick={() => {

              }}
            >加载游戏</div>
            <div class="dr-btn" id="about"
              onClick={() => {

              }}
            >关于</div>
        </div>
    </div>
}


export default MainPage