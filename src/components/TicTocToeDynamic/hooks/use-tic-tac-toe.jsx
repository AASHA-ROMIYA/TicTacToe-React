import React from "react";
const instialBoard=()=>Array(9).fill(null)
const useTicTacToe=()=>{
    const [board,setBoard]=React.useState(instialBoard());
    const [isXNext,setIsXNext]=React.useState(true);
    const WINING_PATTERNS=[
        [0,1,2],
        [3,4,5],
        [6,7,8], 
        [0,3,6],
        [1,4,7],
        [2,5,8],
        [0,4,8],
        [2,4,6]   
    ];
    const calculateWinner=(currentboard)=>{
        for(let i=0;i<WINING_PATTERNS.length;i++){
            const [a,b,c]=WINING_PATTERNS[i];
            if(currentboard[a] && currentboard[a]===currentboard[b] && currentboard[a]===currentboard[c]){
                return currentboard[a];
            }
        }
        return null;
    }
    const handleClick=(index)=>{
        const winner=calculateWinner(board);
        if(winner || board[index]){
            return;
        }
        const newBoard=[...board];
        newBoard[index]=isXNext?'X':'O';
        setBoard(newBoard);
        setIsXNext(!isXNext);
    }
    const getStatusMessage=()=>{
        const winner=calculateWinner(board);
        if(winner){
            return `Winner: ${winner}`;
        }
        if(board.every(square=>square!==null)){
            return "Game is a draw";
        }
        return `Next player: ${isXNext?'X':'O'}`;
    }
    const reset=()=>{
        setBoard(instialBoard());
        setIsXNext(true);
    }
    return{
        board,
        isXNext,
        calculateWinner,
        handleClick,
        getStatusMessage,
        reset,  
    }
}
export default useTicTacToe;