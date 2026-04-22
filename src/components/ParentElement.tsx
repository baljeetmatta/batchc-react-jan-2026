import { Outlet, useParams } from "react-router-dom"

const ParentElement=()=>{
   const params= useParams();//object
    return (
        <>
        <h1>Parent Element</h1>
        {/* <Outlet/> */}
        {params.category}
        {params.id}
        </>
    )

}
export default ParentElement