import { useState } from "react"

export const hooks1 =()=>{
    const[count,setcount] = useState(10)
    return(
        <>
        <p>the count is {count}</p>
        <button type="Button" onClick={()=>setcount(count+2)}>Click Me</button>
        </>
    )
}