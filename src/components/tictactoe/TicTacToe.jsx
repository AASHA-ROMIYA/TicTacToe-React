import React from 'react'
import './TicTacToe.css'
import circle_icon from'../assets/circle.png'
import cross_icon from'../assets/cross.png'

let data=["","","",
          "","","",
          "","","",]
export const TicTacToe = () => {
    let [count,setCount]=React.useState(0);
    let [lock,setLock]=React.useState(false);
    let titleref=React.useRef(null);
    
    const toggle=(e,num)=>{
        if(lock){
            return 0;
        }
        if(count%2===0){
            if(data[num]===""){
                e.target.innerHTML=`<img src=${cross_icon} class="icon"/>`;
                data[num]="X";
                setCount(count+1);
            }
            
        }
        else{
            if(data[num]===""){
                e.target.innerHTML=`<img src=${circle_icon} class="icon"/>`;
                data[num]="O";
                setCount(count+1);
            }
             
           
        }
        checkWinner();
    }
    const checkWinner=()=>{
       if((data[0]===data[1] && data[1]===data[2] && data[2]!=="")) {
        won(data[2]);
       }
       else if((data[3]===data[4] && data[4]===data[5] && data[5]!=="")){
            won(data[5]);
       }
       else if((data[6]===data[7] && data[7]===data[8] && data[8]!=="")){
            won(data[8]);
       }
       else if((data[0]===data[3] && data[3]===data[6] && data[6]!=="")){
            won(data[6]);
       }    
       else if((data[1]===data[4] && data[4]===data[7] && data[7]!=="")){  
            won(data[7]);
       }   
       else if((data[2]===data[5] && data[5]===data[8] && data[8]!=="")){
            won(data[8]);
       }
       else if((data[0]===data[4] && data[4]===data[8] && data[8]!=="")){       
            won(data[8]);
       }
       else if((data[2]===data[4] && data[4]===data[6] && data[6]!=="")){
            won(data[6]);
       }     
          
    }
    const won=(winner)=>{
        setLock(true);
        if(winner==="X"){
            titleref.current.innerHTML="Player X Won";
        }
        else{
            titleref.current.innerHTML="Player O Won";
        }
    }
    const reset=()=>{
       setLock(false);
       setCount(0);
       titleref.current.innerHTML="Tic Tac Toe Game In  <span>  React </span>";
       data=["","","",
             "","","",
             "","","",]
         let boxes=document.getElementsByClassName("boxes");
         for(let i=0;i<boxes.length;i++){
            boxes[i].innerHTML="";
         }
        }
  return (
    <div className='container'>
        <h1 className='title'ref={titleref}>Tic Tac Toe Game In  <span>  React </span></h1>
        <div className="board">
            <div className="row1">
                <div className="boxes" onClick={(e)=>{toggle(e,0)}}></div>
                <div className="boxes" onClick={(e)=>{toggle(e,1)}}></div>
                <div className="boxes" onClick={(e)=>{toggle(e,2)}}></div>
            </div>
            <div className="row2">
                <div className="boxes" onClick={(e)=>{toggle(e,3)}}></div>
                <div className="boxes" onClick={(e)=>{toggle(e,4)}}></div>
                <div className="boxes" onClick={(e)=>{toggle(e,5)}}></div>
            </div>
            <div className="row3">
                <div className="boxes" onClick={(e)=>{toggle(e,6)}}></div>
                <div className="boxes" onClick={(e)=>{toggle(e,7)}}></div>
                <div className="boxes" onClick={(e)=>{toggle(e,8)}}></div>
            </div>
        </div>
        <button className="reset" onClick={reset}>
            Reset Game
        </button>
    </div>
  )
}
