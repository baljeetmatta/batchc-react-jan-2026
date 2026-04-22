import type { DashboardProps } from "./Dashboard";

const SideBar=(props:DashboardProps)=>{
    return (
        <>
        <div>Sidebar content {props.user}</div>
        </>
    )
}
export default SideBar;
