import React, { useEffect, useState } from 'react'

const App = () => {
  const [game,setGame] = useState(false)
  const [position,setPosition] = useState(0)

  const startGame = () =>{
    setGame(true);
  }

  const handleKeyDown = (e) =>{
    if(e.key==="ArrowRight"){
    setPosition((prev) => prev+5)}
  }

  useEffect(()=>{
    window.addEventListener("keydown",handleKeyDown)

    return ()=>{
      window.removeEventListener("keydown",handleKeyDown)
    }
  })

  return (
    <div>
      {!game 
      ? <button onClick={startGame}>start Game</button>
      : <div style={{backgroundColor:"black",borderRadius:"50%",height:"20px",width:"20px",position:"relative",left:`${position}px`}}>

        </div>}
      {game&&<button onClick={()=>setGame(false)}>newgame</button>}
    </div>
  )
}

export default App