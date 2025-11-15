import { useState } from "react";
import "./Todo.css";
function Todo(){ 
    const [inputValue, setInputValue]=useState("");
    const [task, setTask]=useState([]);
    const [editingIndex, setEditingIndex] = useState(null);
    const [editingText, setEditingText] =useState("");

    
function addTask(){
    const text =inputValue.trim();
    if (!text) return;
    setTask([...task, text]);
    setInputValue("");
}

function deleteTask(index){
    const updated = task.filter((_, i) => i !== index);
    setTask(updated)
}

function editTask(index){
    setEditingIndex(index);
    setEditingText(task[index]);

}

function saveEdit(index){
    const text = editingText.trim();
    if(!text) return;
    const updated= task.map((t,i) => (i === index ? text : t));
    setTask(updated);
    setEditingIndex(null);
    setEditingText("");
}

function cancelEdit(){
    setEditingIndex(null);
    setEditingText("");
}
    return (
        <>
        <nav className="navbar-dark bg-dark">
   <div className="container">
      <span className="navbar-brand mb-0 h1">MY TODO LIST</span>
   </div>
   </nav>
   <div className="todo-page">
    <div className="todo-card">

     <div className="mb-3">
     <div className="input-group">
     <input type="text" className="form-control" placeholder="Add a task ToDo" 
     value={inputValue} onChange={(e) => setInputValue(e.target.value)}/>
    <button onClick={addTask}>ADD</button>
   </div>
   </div>

     {task.length === 0 ? (
    <div className="text-muted mb-2">No tasks yet — add one above.</div>
      ) : null}
      <ul className="list-group">
       {task.map((item, index) => (
       <li
            key={index}
             className="list-group-item d-flex align-items-center justify-content-between">
            <div className="flex-grow-1 me-3">
            {editingIndex === index ? (
            <input 
            className="form-control"
              value={editingText}
             onChange={(e) => setEditingText(e.target.value)}/>
                ) : (
              <div className="todo-text">{item}</div>
              )}
        </div>
          <div className="btn-group">
            {editingIndex === index ? (
            <>
             <button className="btn btn-success btn-sm" onClick={() => saveEdit(index)}>SAVE</button>
              <button className="btn btn-secondary btn-sm" onClick={cancelEdit}>CANCEL</button>
                  <button className="btn btn-outline-danger btn-sm" onClick={() => deleteTask(index)}>DELETE</button>
                    </>
                  ) : (
                    <>
                  <button className="btn btn-outline-primary btn-sm" onClick={() => editTask(index)}>EDIT</button>
                 <button className="btn btn-outline-danger btn-sm" onClick={() => deleteTask(index)}>DELETE</button>
                </>
)}
</div>
</li>
 ))}
 </ul>
 </div>
 </div>
 </>
 );
}

export default Todo;