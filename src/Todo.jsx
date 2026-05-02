
import { useSelector } from 'react-redux';
import NewTask from './NewTask';
import { useDispatch } from "react-redux";
import { deleteTodo } from './feature/todo/todoSlice';
import { markAsdone } from './feature/todo/todoSlice';


export default function Todo () {
        const todos = useSelector ((store) => store.todos)
         const dispatch = useDispatch();

         const clikehandeler = (id) => {
             dispatch( deleteTodo(id));
         }

         const markDone = (id) => {
            dispatch(markAsdone(id));
            
         }
   


    return (
        <>
        <NewTask/>
        <h2>Todo List</h2>
        <ul>
               { todos.map((todo) => (
                (<li key={todo.id}>{todo.task}
                <button onClick= {() => clikehandeler(todo.id)}>Delete</button>
                <button onClick={() =>markDone(todo.id)} >Done</button>
                </li>)

               ))
            }
            </ul>
           
        </>
    )
}