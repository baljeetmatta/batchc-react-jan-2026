import * as yup from "yup"
export const passwordSchema=yup.string()
        .required("Password must have a values")
        .min(6,"Password lenght min 6 characters")
        
