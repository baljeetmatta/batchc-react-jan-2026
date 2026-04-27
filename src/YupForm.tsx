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
          {errors.age?<p>{errors.age.message}</p>:""}
       
         <input type="password" {...register("password")}/>
         <input type="password" {...register("cpassword")}/>
         
         {errors.cpassword?<p>{errors.cpassword.message}</p>:""}
        <input type="text" {...register("email")}/>
         {errors.email?<p>{errors.email.message}</p>:""}
        
        <input type="checkbox" value="One" {...register("skills")}/>One
       <input type="checkbox" value="Two" {...register("skills")}/>Two
        <input type="checkbox" value="Three" {...register("skills")}/>Three
         {errors.skills?<p>{errors.skills.message}</p>:""}
        
        <input type="submit"/>

        </form>

        </div></>
    )
}
export default YupForm;
