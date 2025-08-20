import { useState } from "react";
function Counter(){
    let [count,setcount]=useState(0)
    const increment=()=>{
        setcount(count+1)
    }
    const decrement=()=>{
        setcount(count-1)
    }
    const reset=()=>{
        setcount(count=0)
    }
return(
    <>
    <h1>{count}</h1>
    <button onClick={increment}>Increment </button>
    <button onClick={reset}>Reset </button>
    <button onClick={decrement}>Decrement </button>
    </>
)
}
export default Counter