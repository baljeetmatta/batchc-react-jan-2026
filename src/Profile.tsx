import { useContext } from "react";
import type { DashboardProps } from "./Dashboard";
import { UserContext, type UserType } from "./UserContext";

// const Profile=(props:DashboardProps)=>{
//     return (
//         <>
//         <div>Profile content {props.user}</div>
//         </>
//     )
// }
// export default Profile;


const Profile=()=>{
    const data=useContext<UserType|null>(UserContext);

    return (
        <>
        <div>Profile content {data?.name}</div>
        </>
    )
}
export default Profile;
