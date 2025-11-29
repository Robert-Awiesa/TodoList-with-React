import { useNavigate } from 'react-router-dom';
import './AddTodo.css';
export function AddTodo({task, setTask, addTask}){
const navigate = useNavigate();

function handleAdd(){
  addTask();
  navigate("/")
}
  return(
    <div className="add-todo-container">
      <input type="text"
      placeholder="Enter your task"
      value={task}
      onChange={(e) => {
        console.log(task)
        setTask(e.target.value)
      }
    }
      className="text_input"/>
      <button onClick={handleAdd} className="add_button">Add Task</button>
    </div>
  )
}