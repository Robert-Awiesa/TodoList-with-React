import "./SearchTodo.css";
export function SearchTodo({ tasks, setTasks }) {
  // delete a task
  function deleteTask(index) {
    const newList = [...tasks];
    newList.splice(index, 1);
    setTasks(newList);
  }

  // mark a task as done or undone
  function toggleDone(index) {
    const newList = [...tasks];
    newList[index].done = !newList[index].done; // switch true/false
    setTasks(newList);
  }

  return (
    <div className="main-container">
      <div className="container">
        <input placeholder="Search note...." className="search_input" />
        <select name="" id="" className="status_select">
          <option value="all">All</option>
          <option value="completed">Completed</option>
          <option value="pending">Pending</option>
        </select>
        <button className="toggles">Tog</button>
      </div>
      <div>
        <ul className="task-list">
          {tasks.map((item, index) => (
            <li key={index} className="todo-item">
              <div className="left">
                <input
                  type="checkbox"
                  className="checkbox"
                  checked={item.done}
                  onChange={() => toggleDone(index)}
                />

                <span
                  className="task-text"
                  style={{
                    textDecoration: item.done ? "line-through" : "none",
                  }}
                >
                  {item.text}
                </span>
              </div>

              <button
                onClick={() => deleteTask(index)}
                className="delete-button"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
