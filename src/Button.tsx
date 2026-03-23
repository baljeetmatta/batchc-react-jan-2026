// const clickHandler=()=>{
//     alert("Button Clicked");

// }
type ButtonProps={
    click:()=>void;
}
function Button(props:ButtonProps){
    return <button onClick={props.click}>Click me</button>
}
export default Button;
