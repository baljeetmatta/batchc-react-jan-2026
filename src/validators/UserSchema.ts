import * as yup from "yup"
export const UserSchema=yup.object({
    name:yup.string()
    .trim()
    .required("Name must be required")
    .min(4,"Minimum 4 characters")
    .lowercase(),
    age:yup.number()
    .min(18,"Age must be minimum 18")
})