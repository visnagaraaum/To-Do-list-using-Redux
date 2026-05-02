import { useState } from "react"
import { useDispatch } from "react-redux";
import { addTodo } from "./feature/todo/todoSlice";

    export default function NewTask() {
        let [task, setTask] = useState("");
        const dispatch = useDispatch();

        const submitHandel = (evt) => {
            evt.preventDefault();
            
            dispatch(addTodo(task))
            setTask("")
            
        }
        return (
            <>
            <form onSubmit={submitHandel}>

                <input onChange={(e) => {
                    setTask(e.target.value)
                }}></input>
                <button>Add Task</button>
                </form>
                </>
        )
    }