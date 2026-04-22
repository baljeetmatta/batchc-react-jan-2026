import {useForm} from "react-hook-form"
const HookForm=()=>{

    const {handleSubmit,register,formState}=useForm();
    //errors
    const {errors}=formState;


const mySubmit=(data:any)=>{
    console.log(data);
}
    return (
        <>
        <div>
            <form onSubmit={handleSubmit(mySubmit)}>
        <input type="text" {...register("name",{
            required:"Name must be specified",
            minLength:{
                value:4,
                message:"Name must be of atleast 4 characters"
            },
            // validate:value=>{
            //     return value=="admin"||"Name not validated";
            // }
            validate:{
                adminError:value=>{
                    return value=="admin"||"You must be admin";
                },
                capsErro:value=>{
                    return value=="ADMIN"||"ADMIN MUST BE CAPS";
                },

            }
           
        })}/>
        {errors.name?.message}
        <input type="text" {...register("age")}/>
        <input type="submit"/>

        </form>

        </div></>
    )
}
export default HookForm;

//required,minLength,maxLength, min,max,pattern,validate