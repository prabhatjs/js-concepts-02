import {createSlice,nanoid} from '@reduxjs/toolkit'

const initialState={
    todos:[{id:1,text:"go to gym"}]
}

export const todoSlice=createSlice({
    name:"AddKroTodo",
    initialState,
    reducers:{
        addToDo:(state,action)=>{
            const todo={
                   id:nanoid(),
                   text:action.payload
                }
                state.todos.push(todo)
        },
        removeToDo:(state,action)=>{
            state.todos=state.todos.filter(
                (todo)=>todo.id!==action.payload
            )
        },
    }
})
//reducer take property and function