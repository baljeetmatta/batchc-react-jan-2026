
import './App.css'
import Count from './Count'
import Counter from './Counter'
import CounterClass from './CounterClass'
function App(){
  return (
    <>
    <CounterClass/>
    </>
  )
}
// import Button from './Button'
// import Greet from './Greet'
// import GreetClass from './GreetClass'
// import Greeting from './Greeting'
// const myfunction=(e:React.MouseEvent<HTMLButtonElement>)=>{


//   //console.log((e.target as HTMLButtonElement).value);
// //console.log(e.target.value)
//   alert("Button Clicked");
// } 

// const myfunction1=()=>{
//   alert("Button1 Clicked");
// } 

// function App(){
//   return (
//     <>
//     <div> 
//     <Button click={myfunction}/>
//     <Button click={myfunction1}/>
   
//     </div>
//     <GreetClass name="CodeQuotient"/>

//     <Greeting name="Code">
//       <Greet name="CodeQuotient" age={10} />
//     </Greeting>
//     </>
//   )
// }
// import Greet from './Greet'
// import React from 'react'
// import Person from './Person'
// import PersonList from './PersonList'


// function App() {
//   const person={
//     name:"CodeQuotient",
//     years:10
//   }
//   const personsList=[
//     {
//       "name":"CodeQuotient",
//       "years":10
//     },
//     {
//       name:"Demo",
//       years:5
//     }
//   ]
//   return (
//     <>
//       <p>Greeting Component</p>
//       <Greet name="ABC" age={10} />
//        <Greet name="XYZ"/>
//         <Greet name="Code"/>
//         <Person details={person}/>
//         <PersonList details={personsList}/>
//     </>
//   )
// }

export default App
