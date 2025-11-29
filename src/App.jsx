import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import "./App.css";
import { FloatingAddButton } from "./components/FloatingAddTodoButton";
import { Header } from "./components/Header";
import { SearchTodo } from "./components/SearchTodo";
import { AddTodo } from "./components/AddTodo";
function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  function addTask(){
    if(task === "") return;
    const newTask = {text: task, done: false};
    setTasks([...tasks, newTask]);
    setTask("");
  }
  return (
    <div className="app_container">
      <Header />
      <Routes>
        <Route path="/" element={<SearchTodo tasks={tasks} setTasks={setTasks} />} />
        <Route path="/add" element={<AddTodo task={task}
             setTask={setTask}
             addTask={addTask} />} />
      </Routes>
      <FloatingAddButton />
    </div>
  );
}

export default App;
