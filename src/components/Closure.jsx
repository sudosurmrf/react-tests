import { useState, useRef } from "react";

const Closure = () => {

  const [count, setCount] = useState(0);
  const countRef = useRef(0);


  const increment = () => {
    setCount(prev => prev + 1);
    countRef.current += 1;
    countRef.old = 0;
    console.log('state count: ', count)
    console.log('ref count: ', countRef.current)
    console.log('ref old: ', countRef.old)
    setCount(prev => prev + 1);
    countRef.current += 1;
    countRef.old += 1;
    console.log('state count: ', count)
    console.log('ref count: ', countRef.current)
    console.log('ref old: ', countRef.old)
    setCount(prev => prev + 1);
    countRef.current += 1;
    countRef.old += 1;
    console.log('state count: ', count)
    console.log('ref count: ', countRef.current)
    console.log('ref old: ', countRef.old)
  }
  console.log('outside state', count);
  console.log('outside ref', countRef);
  return (
    <>
      <h1>Click this button to check closure from state</h1>
      <button onClick={() => increment()}>Increment</button>

    </>
  )
}

export default Closure;