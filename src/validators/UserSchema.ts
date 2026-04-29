import * as yup from "yup"
import { passwordSchema } from "./passwordSchema"
//zod
export const UserSchema=yup.object({
    name:yup.string()
    .trim()
    .required("Name must be required")
    .min(4,"Minimum 4 characters")
    .lowercase(),
    age:yup.number()
    // .min(18,"Age must be minimum 18")
    ,
    password:passwordSchema,
  //  password:yup.string().required("Password is required").min(6,"Password must of atlest 6 characters"),
    cpassword:yup.string()
              .oneOf([yup.ref("password")],"Password and Confirm Password Must Match"),
    email:yup.string()
    .when("age",{
        is:(age:number)=>age>=18,
        then :schema=>
            schema.required("Email must be give").email("notA Valid email")
        ,otherwise:schema=>
            schema.notRequired()
    }),
    skills:yup.array().
    required("Skills must be selected").
    min(2,"select atleast two skills")
    // .required("Email must be given")
    // .email("Email is not valid")
})