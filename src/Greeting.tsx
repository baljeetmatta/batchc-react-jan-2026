type GreetingProps={
    name:string,
    children:React.ReactNode
}
const Greeting=(props:GreetingProps)=>{
    return <h1>{props.name}-{props.children}</h1>

}
export default Greeting;
