import React, {useState, useEffect, createRef} from "react";

class Nonogram {
  constructor() {
    this.width = 1;
    this.height = 1;
    this.puzzle = null;
    this.grid = null;
    this.doms = {
      container: null,
      row: null,
      col: null,
    };
  }

  loadPuzzle(puzzleInfo) {
    this.width = puzzleInfo.width;
    this.height = puzzleInfo.height;
    this.puzzle = puzzleInfo;

    this.grid = [];
    for(let i = 0; i < this.height; i++) {
      this.grid[i] = new Array(this.width).fill(0);
    }
  }


  createGrid() {
    let container = this.doms.container;
    if(!container) {
      return;
    }
    container.style.gridTemplateColumns = `repeat(${this.width}, 1fr)`;
    
    let grid = this.puzzle.grid;
    for (let row = 0; row < this.height; row++) {
      for (let col = 0; col < this.width; col++) {
        const cell = document.createElement('div');
        cell.className = 'grid-cell';
        cell.dataset.row = row;
        cell.dataset.col = col;
        
        if (grid[row][col] === -1) {
            cell.classList.add('banned');
        }
        
        cell.addEventListener('click', () => this.handleCellClick(row, col));
        
        container.appendChild(cell);
      }
    }
  }

  updateUI(row, col) {
    const cell = this.doms.container.querySelector(`.grid-cell[data-row="${row}"][data-col="${col}"]`);
    const value = this.grid[row][col];
    cell.classList.remove('filled', 'marked');
    
    if (value === 1) {
        cell.classList.add('filled');
    }
  }

  handleCellClick(row, col) {
    let grid = this.puzzle.grid;
    const currentValue = grid[row][col];
    if(currentValue === -1) {
      return;
    }

    if (this.grid[row][col] === 1) {
      this.grid[row][col] = 0;
    } else {
      this.grid[row][col] = 1
    }

    this.updateUI(row, col);
  }

  checkResult() {
    
    for (let i = 0; i < this.height; i++) {
      let sum = 0;
      for(let j = 0; j < this.width; j++) {
        sum += this.grid[i][j]; 
      }
      if(sum != this.puzzle.col[i]) {
        return false;
      }
    }

    for (let i = 0; i < this.width; i++) {
      let sum = 0;
      for(let j = 0; j < this.height; j++) {
        sum += this.grid[j][i]; 
      }
      if(sum != this.puzzle.row[i+1]) {
        return false;
      }
    }

    return true;
  }
}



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

const TEST_INFO = {
  width: 6,
  height: 3,
  grid: [
    [0, 1, 0, 1, 0, 1],
    [-1, 1, -1, 1, -1, 1],
    [0, 1, 0, 1, 0, 1],
  ],
  row: [0, 0, 3, 0, 3, 0, 3],
  col: [3, 3, 3],
  id: 1,
}

const TEST_INFO2 = {
  width: 8,
  height: 3,
  grid: [
    [0, 1, 0, 1, 0, 1, 0, 1],
    [-1, 1, -1, 1, -1, 1, 0, 1],
    [0, 1, 0, 1, 0, 1, 0, 1],
  ],
  row: [0, 0, 3, 0, 3, 0, 3, 0, 1],
  col: [3, 4, 3],
  id: 1,
}

function NonogramUI(props) {
  // let info = props.nonogramInfo;
  const [info, setInfo] = useState(TEST_INFO);

  const ref = createRef();
  let nonogram = new Nonogram();

  useEffect(() => {
    if(!info) {
      return;
    }

    nonogram.doms.container = ref.current;
    nonogram.doms.container.innerHTML = "";
    nonogram.loadPuzzle(info);
    nonogram.createGrid();
  }, [info]);



  return <div>
    <div className="nonogram-main">
      <RowUI size={info ? info.width + 1 : 4} info={info.row}></RowUI>
      <div className="nonogram-pad">
        <ColUI size={info ? info.height : 5} info={info.col}></ColUI>
        <div ref={ref} className="grid-container"></div>
      </div>
    </div>
    
    <button onClick={() => {
      let ret = nonogram.checkResult();
      console.log(ret);
      if(ret) {
        setInfo(TEST_INFO2 == info ? TEST_INFO : TEST_INFO2)
      }
    }}>check result</button>
  </div>
}


/**
 * 
 * @param {*} props 
 * @returns 
 */

function GamePad(props) {
  let storyInfo = props.storyInfo;
  

  return <div>

  </div>
}


/**
     <button onClick={() => {
      let width = Math.floor(Math.random() * 5+ 3);
      let height = Math.floor(Math.random() * 5 + 3);
      let grid = [];
      for(let i = 0; i < height; i++) {
        grid[i] = [];
        for(let j = 0; j < width; j++) {
          grid[i][j] = Math.floor(Math.random()*2 + 0.5) - 1;
        }
      }
      console.log(width, height, grid);
      setInfo({width, height, grid});
    }}>random</button>
 */

export default NonogramUI