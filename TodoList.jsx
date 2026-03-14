import React from 'react'
import Todo from './Todo'
import { useState } from "react";


function TodoList({ todos, onRemoveTodo }) {

    return (
        <div style={{ width: '100%', marginTop: '50px', }}>
            {todos.map((todo) => (
                <Todo key={todo.id} todo={todo} onRemoveTodo={onRemoveTodo} />
            ))}


        </div>
    )
}

export default TodoList