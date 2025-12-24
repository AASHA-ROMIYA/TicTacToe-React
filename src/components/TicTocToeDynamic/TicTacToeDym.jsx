import React from 'react'
import './TicTacToeDym.css'
import useTicTacToe from './hooks/use-tic-tac-toe'
export const TicTacToeDym = () => {
    const {board,handleClick,getStatusMessage,reset}=useTicTacToe();
    
  return (
    <div className='container'>
        <h1 className='title'>Tic Tac Toe Game In  <span>  React </span></h1>
        <div className="status">
            {getStatusMessage()}
            <button className='reset' onClick={reset}>Reset</button>
        </div>
        
        <div className="board">
            {board.map((b,index)=>{
                return(
                    <div className='boxes' key={index} onClick={()=>handleClick(index)}>{b}</div>
                )
            })
          }
          
        </div>
    </div>
  )
}
