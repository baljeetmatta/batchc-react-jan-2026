import { useState } from "react";
type Counter = {
    count: number;
}
const Count = () => {
    //console.log(useState());
    //const [count,setCount]=  useState(0);
    const [data, setCount] = useState<Counter | null>(null);



    const clickHandler = () => {
        // count++;
        if (data != null)
            setCount({ count: data.count + 1 });
        else{
            setCount({count:1});
            
        }
        console.log(data?.count);



    }
    // let count=1;
    return (
        <>
            {data?.count}
            <div>
                <button onClick={clickHandler} >Click Me</button>
            </div>
        </>

    )
}
export default Count;
