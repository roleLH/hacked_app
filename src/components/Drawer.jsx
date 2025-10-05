import React, { useState, useEffect, useCallback, createRef } from 'react';
import GameState from "../..";
import GCore from '../core';
import "./drawer.css"

function Drawer(props) {

  return <div className={"drawer-container" + (props.open ? " open" : "")}>
    <div className="drawer-handle"></div>
    {/* <div className="drawer-header">{props.header}</div> */}
    <div className="drawer-content">{props.children}</div>
  </div>
}

export default Drawer;