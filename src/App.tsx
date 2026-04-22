
//import { Link, NavLink, Route, Routes, useNavigate } from 'react-router-dom'
import { useRef, useState } from 'react';
import './App.css'
// import About from './components/About'
// import Contact from './components/Contact'
// import Home from './components/Home'
// import Count from './Count'
// import Counter from './Counter'
// import CounterClass from './CounterClass'
// import Dashboard from './Dashboard'

// import { UserContext,type UserType } from './UserContext'
// import ParentElement from './components/ParentElement'
// function App(){
//     const navigate=useNavigate();


// const clickHandler=()=>{

//     navigate("/contact",{state:{name:20}});

// }
//   return (
//     <>
//     {/* <Dashboard user={data}/> */}
//     {/* <UserContext.Provider value={data}>

//     <Dashboard/>

//     </UserContext.Provider> */}
//   {/* <Home/>
//   <Contact/>
//   <About/>
//    */}
//    <div >
//     {/* <div><a href="/">Home</a></div> <div><a href="/about">About</a></div> <div><a href="/contact">Contact</a></div>
//     */}
//     <NavLink to="/">Home</NavLink>  <NavLink to="/about">About</NavLink>
//      <NavLink to="/contact">Contact</NavLink>
//       <button onClick={clickHandler}> Contact</button>
//    </div>

//    <Routes>
//     <Route path="/" element={<Home/>}/>
//     <Route path="/about" element={<About/>}/>
//     <Route path="/contact" element={<Contact/>}/>
//     <Route path="/other" element={<>Another Element</>}/>
//     <Route path="/products/:category/:id" element={<ParentElement/>}/>

//     {/* <Route path="/products/" element={<ParentElement/>}>

//       <Route path="elect" element={<>Electronics Products</>}/>
//       <Route path="tech" element={<>Tech Products</>}/>
//       <Route path="food" element={<>Food Products</>}/>

//     </Route> */}
//    </Routes>
//     </>
//   )
// }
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

// function App() {
//   //let name="";
 
//   const [name, setName] = useState("");
//  const [age, setAge] = useState("");
//  const [city, setCity] = useState("");

 
//   const nameChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
//     //name=e.target.value;
//     setName(e.target.value);



//   }
//   const ageChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
//     //name=e.target.value;
//     setAge(e.target.value);



//   }
//   const cityChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
//     //name=e.target.value;
//     setCity(e.target.value);



//   }
//   const clickHandler = () => {
//     // alert(name);
//     alert(name+" "+age+" "+city);

//     //setName("Code");

//   }
//   return (
//     <>
//       <form>
//         <input value={name} type="text" onChange={nameChangeHandler} />
//         <input value={age} type="text" onChange={ageChangeHandler} />
       
//         <input value={city} type="text" onChange={cityChangeHandler} />
       
//         <input type="button" value="Submit" onClick={clickHandler} />

//       </form>
//     </>
//   )
// }

// function App()
// {
//   const [formData,setFormData]=useState({
//     name:"",
//     age:"",
//     city:""
//   })
//   const handler=(e:React.ChangeEvent<HTMLInputElement>)=>{
//     //e.target ->name,value
//     const {name,value}=e.target;
//     setFormData((prev)=>({
//       ...prev,
//       [name]:value
//     }))
// ///Object 
// // let obj={name:"Code","age":10};
// // let key="age";
// // obj.age=20;
// // obj[key]=30;


//   }
//   const clickHandler=()=>{
//     alert(formData.name+" "+formData.age+" "+formData.city);

//   }
//   return (
//     <>
//     <form>
//         <input type="text" name="name" onChange={handler} />
//         <input type="text"  name="age" onChange={handler}/>
       
//         <input  type="text"  name="city" onChange={handler} />
       
//         <input type="button" value="Submit" onClick={clickHandler} />

//       </form>
//       </>
//   )
// }
// function App()
// {
//   const nameRef=useRef<HTMLInputElement|null>(null);
//   const ageRef=useRef<HTMLInputElement|null>(null);
  
//   const clickHandler=()=>{
//     alert(nameRef?.current?.value);

//   }
//   return (
//     <>
//     <form>
//       <input ref={nameRef} type="text"/>
//       <input ref={ageRef} type="text"/>
//       <input type="button" value="Send" onClick={clickHandler}/>

//     </form>
//     </>
//   )
// }
import {useForm} from "react-hook-form"
type formType={
  name:string,
  age:string,
  city:string
}
function App()
{

  //useForm->Objects
  const {
    register,
    handleSubmit,
    watch,
    formState:{errors}
  }=useForm<formType>();

  const  mySubmit=(data:formType)=>{
console.log(data);
  }
  return (
    <>
    <form onSubmit={handleSubmit(mySubmit)}>
      <input {...register("name",{required:"Name must be defined"})} type="text"/>
      {
        errors.name?<p className='error-msg'>{errors.name.message}</p>:""
      }
      <input {...register("age")}  type="text"/>
      <input {...register("city")}  type="text"/>
      <input type="submit"/>

    </form>
    </>
  )
}
export default App
