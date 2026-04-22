import { useState } from "react";

const Forms=()=>{
    const [formsData,setFormsData]=useState({
        name:"",
        age:""
    })
    const changeHandler=(evt:React.ChangeEvent<HTMLInputElement>)=>{

        const {name,value}=evt.target;
        // if(name=="age")
        // {
        //     if(parseInt(value)<18)
        //     {
        //         console.log("Age not matched");

        //         return ;
        //     }

        // }
            setFormsData((prev)=>({
            ...prev,
            [name]:value
        }))

    }
    const clickHandler=()=>{
        console.log(formsData);
        if(parseInt(formsData.age)<18)
        {
            console.log("Error in age");
            return;
        }

        console.log("Submit data");

    }

    return (
        <>
        <div>
            <form>
            <input type="text" required value={formsData.name} name="name" onChange={changeHandler}/>
             <input type="text" min={18} value={formsData.age} name="age" onChange={changeHandler}/>
             {/* <input type="button" value="send" onClick={clickHandler}/> */}
             <input type="submit"/>
             
</form>

        </div>
        </>
    )

}
export default Forms;
