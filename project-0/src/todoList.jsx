import React from 'react';
import {useState} from 'react';



export const ToDoList = () => {
    const [todo, setTodo] = useState("");
    const [todos, setTodos] = useState([]);
    const [editIndex, setEditIndex] = useState(null);

    const handleAdd = () => {
    if(todo.trim() === "") return;
    
    if(editIndex != null){
      const updatedTodos = [...todos]; //copying all the el from todos into new array
      updatedTodos[editIndex] = todo; //moving to the index where we want to update the task
      setTodos(updatedTodos);
      setEditIndex(null);

    }
    else{
     setTodos([...todos, todo])  //new array created and append the todo at last
    }
   
    setTodo("");
}

    const handleEdit = (index) => {
          setTodo(todos[index]);
          setEditIndex(index);

    }

    const handleDelete = (index) => {
          const updatedTodos = todos.filter((item, i) =>  i != index ) //since we cant apply loop here so we will use map or filter
          setTodos(updatedTodos);
          
    }


    return (
        <div>
            <h1>Todo App</h1>
        <div>
            <input type = 'text' placeholder = "Enter todo" value = {todo}
            onChange = {(e) => setTodo(e.target.value)} />

            <button onClick = {handleAdd}>
                {editIndex != null ? "Update" : "Add"}
            </button>
        </div>
        
        <ul>
            {todos.map((item, index) => (
                <li>
                    {item}
                    <div>
                        <button onClick = {() => handleEdit(index)} > Edit </button>
                        <button onClick = {() => handleDelete(index)}> Delete</button>
                    </div>
                </li>
            ))}
        </ul>
 
     </div>
    )
}