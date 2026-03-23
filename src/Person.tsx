type PersonProps={
    details:{
        name:string,
        years:number
    }
}
const Person=(props:PersonProps)=>{

    return (
        <>
        {props.details.name}
        </>
    )
}
export default Person;
