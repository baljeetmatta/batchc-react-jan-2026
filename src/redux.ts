//Parent ->Child
/*
props
context
redux- store
STORE, ACTION, REDUCER
STORE -CENTRAL STORAGE

ACTIONS- EVENTS
BUGTRACKING
ADD_BUG, RESOLVE_BUG, DELETE_BUG

REDUCER -LOGICAL -EVENT HANDLER
1. EXISTING STORE,
2. ACTION

RETURN THE UPDATE STORE STATE
1. DESIGN THE STORE
2. DEFINE ACTIONS
3. REDUCER
4. SETUP STORE

1. DESIGN THE STORE->STRUCTURE OF STORE
    [
        {
            id:number,
            description:string,
            resolved:boolean
        }
    ]
    ECOMMERCE
    {
        carts:[
        {
         productid:number,
         qty:number
        },{}
        
        ],
        userAuth:{},
        favourites:{productid:number}
    }

    2. ACTIONS->object

    const ADD_BUG="Bug_Added";

    ADD_BUG
    {
        type:ADD_BUG,
        payload:{
         description:string
        }
    }
    DELETE_BUG
    {
        type:"Delete",
        payload:{
            id:number
        }    
    }
    RESOLVE_BUG
    {
        type:"Resolve",
        payload:{
            id:number
        }
    }

    3. Reducer ->plain Function (existingState,action)
    logical code->update the state
    return the update state
    //Pure functions

*/

import { createStore } from "redux"


//1. Design the Store->Structure of Store
//Bugtracking


type StoreType={
    id:number,
    description:string,
    resolved:boolean
}
//2. Actions
// const ADD_BUG:string="Bug_Added";
// const DELETE_BUG="Bug_Deleted";
// const RESOLVE_BUG="Bug_Resolved";
type AddAction={
    type:"ADD",
    payload:{
        description:string
    }
}

type DeleteAction={
    type:"DELETE",
    payload:{
        id:number
    }
}

type ResolveAction={
    type:"RESOLVE",
    payload:{
        id:number
    }
}
type BugActions=AddAction|DeleteAction|ResolveAction;
//Store, Action->Reducer
let id=1;
//3 Reducer
function BugReducer(state:StoreType[]=[],action:BugActions)
{
    if(action.type=="ADD")
    {
        const currentState=[...state];
        currentState.push({
            id:id,
            description:action.payload.description,
            resolved:false,
        })

        return currentState;
    }
    if(action.type=="RESOLVE")
    {
        //const currentState=[...state];
       const currentState=state.map((item)=>{
            if(item.id==action.payload.id)
                item.resolved=true;

            return item;
        })
      

        return currentState;
    }
    if(action.type=="DELETE")
    {
        //const currentState=[...state];
       const currentState=state.filter((item)=>{
            if(item.id!=action.payload.id)
                return true;

            
        })
      

        return currentState;
    }
return state;
}
//4 Store Setup
//1 Slice->1 Slice
const store=createStore(BugReducer);

console.log(store.getState());
function AddBug(description:string)
{
store.dispatch({
    type:"ADD",
    payload:{
        description:description
    }
})
}
console.log(store.getState());

store.dispatch({
    type:"RESOLVE",
    payload:{
        id:1
    }
})
console.log(store.getState());

store.dispatch({
    type:"DELETE",
    payload:{
        id:1
    }
})
console.log(store.getState());

//Command Required
//npm i redux
//to execute the ts file in react
//npx ts-node redux.ts  

//Store, Action, Reducer
// Toolkit
//Store ->Slice(Reducer(actions))->Toolkit
