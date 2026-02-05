
import {MdDelete } from "react-icons/md";
import { MdEdit } from "react-icons/md";
import { useState } from "react";

import { IoMdCheckmark } from "react-icons/io";


export const TodoList = ({  id, data,  checked, onHandleCheckedTodo, onHandleDeleteTodo, onHandleEditTodo}) => {
  


    return (
         <li className="todo-item">

         <span className={checked ? "checkList" : "notCheckList"}> {data}</span>

         <button className="check-btn" onClick = {() => onHandleCheckedTodo(id)}> 
         < IoMdCheckmark/> 
           </button>

        <button className="delete-btn " onClick={ () => onHandleDeleteTodo(id)}>
       < MdDelete/> 
         </button>

          <button className="edit-btn " onClick={ () => { const newText = prompt("Edit todo:", data);
    if (newText) {
      onHandleEditTodo(id, newText);
    }
  }}>
       < MdEdit/> 
         </button>
                     </li>               
    );
};