import React, { useState } from "react";
import CodeEditor from "./CodeEditor";
import EditorButtonsPanel from "./EditorButtons";
import GEditorCore from "../editorcore";
import MDView from "./MDView";
import '@fortawesome/fontawesome-free/css/all.min.css';
import NonogramUI from "../nonogram";

function Main() {
  const [lines, setLines] = useState([]);

  return <div class="mobile-container">
    <div class="content">
      <div class="upper-section">
        <div class="game-status">
            <div class="status-item">
                <span class="status-label">Temperature</span>
                <span class="status-value flame"><i class="fa fa-thermometer-half"></i> 5°C</span>
            </div>
        </div>
        {/* <CodeEditor allLines={lines}></CodeEditor> */}
        {/* <MDView></MDView> */}
        <NonogramUI></NonogramUI>
      </div>
      <div class="lower-section">
            <EditorButtonsPanel onTokenChange = {(token) => {
							if(GEditorCore.pushTokenByButtonInfo(token)) {
								setLines(GEditorCore.getAllLines());
							}

						}}></EditorButtonsPanel>
      </div>
    </div>
  </div>
}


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