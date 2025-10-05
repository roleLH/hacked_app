import React, { useEffect, useState } from "react";
// import CodeEditor from "./CodeEditor";
import EditorButtonsPanel from "./EditorButtons";
import GEditorCore from "../editorcore";
import MDView from "./MDView";
import '@fortawesome/fontawesome-free/css/all.min.css';
import GamePad from "./GamePad";
import GameState from "../..";
import GCore from "../core";
import MainPage from "./MainPage";
import "./codeeditor.css"
import DiaryPanel from "./DiaryPanel";
import Drawer from "./Drawer";
import Toast from "./Toast";

let toastTimer = null;
function Main() {
  const [questionLoaded, setLoaded] = useState(false);
	const [storyloaded, setStoryLoaded] = useState(false);
	const [UIState, setUIState] = useState(GameState.state);

  useEffect(() => {
    GCore.on("question_loaded", (flag) => {
        setLoaded(true);
    });
		GCore.on("story_loaded", (flag) => {
				setStoryLoaded(true);
		});
		GCore.on("switch_state", (state) => {
			setUIState(state);
		});

    GameState.GQuestionManager.loadQuestionFile();
		GameState.GStoryManager.loadStoryFile();

  }, []);

	let panel = null;
	let pad = null;
	if(UIState == GameState.GAME_STATE.main) {
		panel = <MainPage></MainPage>
	} else if(UIState == GameState.GAME_STATE.diaries) {
		panel = storyloaded ? <DiaryPanel stories={GameState.GStoryManager.stories} ></DiaryPanel>: <div>Loading ...</div>
	} else if(UIState == GameState.GAME_STATE.diaryinfo) {

	} 
	
	if(UIState == GameState.GAME_STATE.gaming) {
		panel = <DiaryPanel stories={GameState.GStoryManager.stories} ></DiaryPanel>
		pad = questionLoaded ? <GamePad 
    					story={GameState.GStoryManager.curStory}
  					></GamePad> : <div></div>;
	}


  return <div class="mobile-container">
    {panel}
		<Drawer open={UIState == GameState.GAME_STATE.gaming}>{pad}</Drawer>
		<Toast></Toast>
	</div>
}

/**
 * 

<div class="content">
      <div class="upper-section">
        <div class="game-status">
            <div class="status-item">
            </div>
        </div>
        {pad}
      </div>
      <div class="lower-section">
            <EditorButtonsPanel onTokenChange = {(token) => {
							if(GEditorCore.pushTokenByButtonInfo(token)) {
								setLines(GEditorCore.getAllLines());
							}
						}}></EditorButtonsPanel>
      </div>
    </div>

 */


/**
                 <div class="three-column-layout">
                    <div class="column column-first">
                        <button class="dr-btn dr-btn--brown">
                            <span>New</span>
                        </button>
                        <button class="dr-btn dr-btn--lightblue">
                            <span>Save</span>
                        </button>
                        <button class="dr-btn dr-btn--green">
                            <span>Run</span>
                        </button>
                                                <button class="dr-btn dr-btn--green">
                            <span>Run</span>
                        </button>
                        <button class="dr-btn dr-btn--orange">
                            <span>Find</span>
                        </button>
                    </div>
                    
                    <div class="column column-second">
                        <button class="dr-btn dr-btn--pink">
                            <span>Cut</span>
                        </button>
                        <button class="dr-btn">
                            <span>Copy</span>
                        </button>
                        <button class="dr-btn dr-btn--warning">
                            <span>Paste</span>
                        </button>
                    </div>
                    
                    <div class="column column-third">
                        <button class="dr-btn dr-btn--lightblue">
                            <span>Share</span>
                        </button>
                        <button class="dr-btn dr-btn--green">
                            <span>Settings</span>
                        </button>
                    </div>
                </div>



                <div class="game-message">
            <p>You wake in a cold, dark room.</p>
            <p>A fire burns weakly in the hearth.</p>
            <p>The wind howls outside.</p>
        </div> 
 */


export default  Main;