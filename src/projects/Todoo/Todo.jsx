import { useState } from "react";
import "./Todo.css";
import {Todoform } from "./Todoform";
import {TodoDate} from "./TodoDate";
import {TodoList } from "./TodoList";
import {getLocalStorageTodoData, setLocalStorageTodoData} from "./TodoLocal";


   export const Todo= () =>{
    const [task, setTask]=useState(() => getLocalStorageTodoData());

 
    const handleFormSubmit= (inputValue) =>{

        const {id, content, checked}  = inputValue;

        //to check if the input field is empty or not
     if(!content) return ;

    //tocheck if the data is already existing or not 
    const ifTodoContentMatched= task.find( (curTask) => curTask.content===content );

    if(ifTodoContentMatched) return; 
     
     setTask((prevTask) => [...prevTask, {id, content, checked}]);    
    };  


    setLocalStorageTodoData(task);

   
    // todo handleDeleteTodo function   
    const handleDeleteTodo=(id) =>{

    const updatedTask = task.filter((curTask) => curTask.id!==id);
    setTask(updatedTask);
};


   // todo handlecleardata functionality 
   const handleClearTodoData= () => {
    setTask([]);
   };


   //todohandleCheckedtodo functioality
   const handleCheckedTodo= (id)  =>{
    const updatedTask = task.map ((curTask) => {
        if(curTask.id ===id){
            return {...curTask,checked: !curTask.checked};
        }
        else{
            return curTask;
        }
    });

    setTask(updatedTask);

   };


   //todo handle edit functionality
   const handleEditTodo = (id, newContent) => {
  const updatedTask = task.map((curTask) => {
    if (curTask.id === id) {
      return { ...curTask, content: newContent };
    }
    return curTask;
  });

  setTask(updatedTask);
};



    return (
        //todoDate 
        <section className="todo-container">
            <header>
                <h1> Todo List </h1>
                <TodoDate/>
                 </header>

           
        <Todoform onAddTodo={handleFormSubmit} />

      <section className="myUnOrdList">
                <ul>
                    { task.map((curTask) => {
                        return (

                            <TodoList key={curTask.id}   id={curTask.id}   data={curTask.content} checked={curTask.checked}   onHandleDeleteTodo={handleDeleteTodo}  onHandleCheckedTodo= {handleCheckedTodo} onHandleEditTodo={handleEditTodo} />
                        );
                    })}
                </ul>

            </section>
            <section>
                <button className="clear-btn" onClick={handleClearTodoData } > Clear All</button>
            </section>
        </section>
    );
};
export default Todo;


