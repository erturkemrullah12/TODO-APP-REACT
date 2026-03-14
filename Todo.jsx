import React from 'react'
import { IoIosRemoveCircle } from "react-icons/io";
import { FaEdit } from "react-icons/fa";
import '../App.css';
import { useState } from "react";
import { FaCheck } from "react-icons/fa";

function Todo({ todo, onRemoveTodo }) {

    const { id, content } = todo;

    const [editable, setEditable] = useState(false);

    const removeTodo = () => {
        onRemoveTodo(id);

    }
    return (
        <div style={{
            display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
            border: '1px solid grey', padding: '10px', marginTop: '6px'
        }}>

            <div>
                {
                    editable ? <input className='todo-input' type='text' /> : content
                }
            </div>
            <div>
                <IoIosRemoveCircle className='todo-icons' onClick={removeTodo} />
                {
                    editable
                        ? <FaCheck className='todo-icons' />
                        : <FaEdit className='todo-icons' onClick={() => setEditable(true)} />
                }



            </div>
        </div>

    )
}

export default Todo