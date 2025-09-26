import React from "react";
import NumberInput from "../components/NumberInput";
import VariableInput from "../components/VariableInput";
import CodeEditor from "../components/CodeEditor";
import "./main.css"

function Main() {
  return <div class="mobile-container">
    <div class="content">
      <div class="upper-section">
<div class="game-status">
                    <div class="status-item">
                        <span class="status-label">Temperature</span>
                        <span class="status-value flame"><i class="fa fa-thermometer-half"></i> 5°C</span>
                    </div>
                    <div class="status-item">
                        <span class="status-label">Fire</span>
                        <span class="status-value flame"><i class="fa fa-fire"></i> Low</span>
                    </div>
                    <div class="status-item">
                        <span class="status-label">Wood</span>
                        <span class="status-value wood"><i class="fa fa-tree"></i> 8</span>
                    </div>
                    <div class="status-item">
                        <span class="status-label">Water</span>
                        <span class="status-value water"><i class="fa fa-tint"></i> 3</span>
                    </div>
                </div>
                               <div class="game-message">
                    <p>You wake in a cold, dark room.</p>
                    <p>A fire burns weakly in the hearth.</p>
                    <p>The wind howls outside.</p>
                </div> 
                 <div class="game-message">
                    <p>You wake in a cold, dark room.</p>
                    <p>A fire burns weakly in the hearth.</p>
                    <p>The wind howls outside.</p>
                </div>  <div class="game-message">
                    <p>You wake in a cold, dark room.</p>
                    <p>A fire burns weakly in the hearth.</p>
                    <p>The wind howls outside.</p>
                </div>  <div class="game-message">
                    <p>You wake in a cold, dark room.</p>
                    <p>A fire burns weakly in the hearth.</p>
                    <p>The wind howls outside.</p>
                </div>  <div class="game-message">
                    <p>You wake in a cold, dark room.</p>
                    <p>A fire burns weakly in the hearth.</p>
                    <p>The wind howls outside.</p>
                </div>  <div class="game-message">
                    <p>You wake in a cold, dark room.</p>
                    <p>A fire burns weakly in the hearth.</p>
                    <p>The wind howls outside.</p>
                </div>  <div class="game-message">
                    <p>You wake in a cold, dark room.</p>
                    <p>A fire burns weakly in the hearth.</p>
                    <p>The wind howls outside.</p>
                </div>  <div class="game-message">
                    <p>You wake in a cold, dark room.
                    A fire burns weakly in the hearth.</p>
                    <p>The wind howls outside.</p>
                </div> 

      </div>
      <div class="lower-section">
            {/* <NumberInput></NumberInput> */}
            <VariableInput></VariableInput>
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
 */


export default  Main;