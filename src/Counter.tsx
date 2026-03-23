import { useEffect, useState } from "react";

//UseEffect
const Counter=()=>{
    const [count,setCount]=useState(0);

    const handleCounter=()=>{
        setCount((prev)=>(prev+1));

    }
    let id=0;
    useEffect(()=>{

   
    console.log("Demo");

    id=setInterval(handleCounter,200);
    console.log(id);
 },[]);


    return (
        <>
        This is counter :{count}
        </>
    )

}
export default Counter;
