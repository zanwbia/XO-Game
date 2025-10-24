"use client";
import Cell from "@/Components/Cell";
import { useEffect, useState } from "react";


const winning=[
[0,1,2],
[3,4,5],
[6,7,8],
[0,3,6],
[1,4,7],
[2,5,8],
[0,4,8],
[2,4,6]
]

export default function Home() {
  const [cells, setCells] = useState(["", "", "", "", "", "", "", "", ""]);
  const [go, setGo] = useState("circle");
const [winningmessage,setwinningmessage]=useState("")
const restartGame = () => {
  setCells(["", "", "", "", "", "", "", "", ""]); 
  setGo("circle"); 
  setwinningmessage(""); 
};

  useEffect(()=>{
winning.forEach((combo)=>{
  const circlewins=combo.every((cell)=> cells[cell] ==="circle")
  const crosswins=combo.every((cell)=> cells[cell] ==="cross")
  if(circlewins){
setwinningmessage("Circle wins!")
  }else if(crosswins){
setwinningmessage("Cross wins!")
  }
})
  },[cells])
  useEffect(()=>{
if(cells.every((cell)=>cell !=="")&& !winningmessage)
  setwinningmessage("Draw!")
  },[cells,winningmessage])

  console.log(cells)

  return (
    
    <div className="container">
      <div className="gameboard">
        {cells.map((cell, index) => (
        
        <Cell id={index} go={go} setGo={setGo} key={index} cells={cells} setCells={setCells} cell={cell} winningmessage={winningmessage}/>
        ))}
      </div>
      <div><h4 >{winningmessage}</h4></div>
      {!winningmessage&&<div><h4>{`its now ${go} turn !`}</h4></div>}
       <button onClick={restartGame}>Restart Game</button>
    </div>
  );
}

