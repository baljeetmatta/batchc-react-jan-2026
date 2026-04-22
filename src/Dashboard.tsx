import { useContext } from "react";
import Profile from "./Profile";
import SideBar from "./SideBar";
import { UserContext,type UserType } from "./UserContext";
export type DashboardProps={
    user:string;
}
// const Dashboard=(props:DashboardProps)=>{
//     return (
//         <>
//         {props.user}
//         <Profile user={props.user}/>
//         <SideBar user={props.user}/>
//         </>
//     )
// }
const Dashboard=()=>{
      let data=  useContext<UserType|null>(UserContext);


    return (
        <>
       Dashboard - {data?.name}
<Profile/>

        </>
    )
}
export default Dashboard;
