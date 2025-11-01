import React from 'react'
import TodoItem from "../MyComponents/TodoItem";

export default function Todos(props) {

  let myStyle={
    minHeight : "70vh",
    margin : "50px auto"
  };

  return (
    <div className="container my-3" style={myStyle}>
      <h3 className="my-6">To-Do List</h3>
      {props.todos.length===0 ? "No To-Dos to display" : 
        props.todos.map((todo) =>{
          return (
          <>
          <TodoItem todo={todo} key={todo.sno} onDelete={props.onDelete}/>
          <hr />
          </>
          )
        })
      }
    </div>
  )
}