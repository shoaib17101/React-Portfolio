import { useState } from "react";
function ColorChange(){
    const [color,setcolor]=useState()
    function ChangeBg(e){
      setcolor(e.target.value)
    }
return(
    <div style={{backgroundColor:color}}>
        <h1>Color Picker</h1>
        <p>Selected Color:{color} </p>
    <input type="color" name="" id="" value={color} onChange={ChangeBg} />
    </div>
)
}

export default ColorChange