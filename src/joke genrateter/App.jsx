import React, { useEffect, useState } from 'react'

const App = () => {
 
  const [joke,setjoke] = useState(null) ;

 async function fetchh() {
    let res = await fetch("https://official-joke-api.appspot.com/random_joke")
    let fdata = await res.json();
    setjoke(fdata);
 }


  useEffect(()=>{
     setTimeout(() => {
        fetchh()
     });
  },[])
  
  if(joke==null){
    return <p>loding...</p>
  }

  return (
    <div>
        <h1>{joke.setup}</h1>
        <p>{joke.punchline}</p>
        <button onClick={()=>{
            fetchh()
        }}>NEXT</button>
    </div>
  )
}

export default App