import { useLoaderData, useLocation } from "react-router-dom";

const Contact=()=>{
    const location= useLocation();
    const data= useLoaderData();

    
    return (
        <>
        <div>Contact Page</div>
        {location.state?.name}
        {data}
        </>
    )
}
export default Contact;
