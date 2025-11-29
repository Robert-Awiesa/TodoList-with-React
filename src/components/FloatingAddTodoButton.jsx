import { useNavigate } from "react-router-dom";
import './FloatingAddTodoButton.css';

export function FloatingAddButton(){
  const navigate = useNavigate();
  function handleClick(){
  navigate("/add")
}
  return(
    <div>
      <button className="floating_add_todo" onClick={handleClick}>+</button>
    </div>
  )
}