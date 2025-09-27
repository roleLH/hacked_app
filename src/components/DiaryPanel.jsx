import React, { useEffect, useState } from "react";


/**
 * 
 * @param {id, lock, info} props 
 * @returns 
 */
function DiaryLog(props) {
  let style = `fa lock-icon ${props.lock ? "fa-lock" : "fa-unlock-alt"}`
  return <div className="list-item" onClick={() => {
    if(props.lock) {
      return;
    }
    props.onClick(props.id);
  }}>
    <i className={style}></i>
    <span className="item-name">
      {props.info}
    </span>
  </div>
}


function DiaryPanel(props) {
  let ret = [];
  props.infos.forEach((diary) => {
    ret.push(<DiaryLog lock={diary.lock}
      id= {diary.id}
      info = {diary.info}
      onClick = {(id) => {

      }}
    ></DiaryLog>);
  });

  return <div>
      {ret}
  </div>
}


export default DiaryPanel;