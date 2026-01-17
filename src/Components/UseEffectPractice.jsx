import React,{useState,useEffect} from "react";

function useEffectPractice( props) {
  const [text, setText] = useState("");
  const [count, setCount] = useState(0);
  useEffect(()=>{
     console.log('useEffect Running...')
  },[text,count,props]);
  return (
    <>
      <h1>{text}</h1>
      <label>Enter your name:</label>
      <input type='text' value={text} onChange={(e)=>setText(e.target.value)}></input>
      <h1>The count is {count}</h1>
      <h1>{props.name}</h1>
      <button onClick={()=>{setCount(count+1)}}>Increment</button>
    </>
  );
}

export default useEffectPractice;
