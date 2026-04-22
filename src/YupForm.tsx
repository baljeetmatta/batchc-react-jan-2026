import { yupResolver } from "@hookform/resolvers/yup";
import {useForm} from "react-hook-form"
import { UserSchema } from "./validators/UserSchema";
const YupForm=()=>{

    const {handleSubmit,register,formState}=useForm(
        {
            resolver:yupResolver(UserSchema)
        }
    );
    //errors
    const {errors}=formState;


const mySubmit=(data:any)=>{
    console.log(data);
}
    return (
        <>
        <div>
            <form onSubmit={handleSubmit(mySubmit)}>
        <input type="text" {...register("name"
           
        )}/>
        {errors.name?<p>{errors.name.message}</p>:""}
       
        <input type="text" {...register("age")}/>
        <input type="submit"/>

        </form>

        </div></>
    )
}
export default YupForm;
