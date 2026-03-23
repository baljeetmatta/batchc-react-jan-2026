type PersonProps={
    details:{
        name:string,
        years:number
    }[]
}
const PersonList=(props:PersonProps)=>{

    return (
        <>
        {
            props.details.map((person)=>{
                return(
                    <h1>{person.name}</h1>
                )
            })
        }
        </>
    )
}
export default PersonList;
