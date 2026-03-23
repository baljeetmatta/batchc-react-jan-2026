type GreetProps={
    name:string,
    age?:number
}

function Greet(props:GreetProps){
    return <h1>Greeting to {props.name}</h1>
}
export default Greet;
