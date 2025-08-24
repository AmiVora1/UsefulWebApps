import React, { useState } from 'react';
import './App.css';
import { FaCheckCircle } from 'react-icons/fa';
import { AiOutlineClockCircle } from 'react-icons/ai';



function App() {
  const [task, setTask] = useState('');
  const [todos, setTodos] = useState([]);

  //var activeTodos = todos.filter(todo => !todo.completed);
  //var completedTodos = todos.filter(todo => todo.completed);

   const handleAdd = () => {
    if (task.trim()) {
      setTodos([...todos, { text: task, completed: false }]);
      setTask('');
    }
  };

const toggleComplete = (index) => {
  
  
  var updatedTodos = [...todos];
    updatedTodos[index].completed = !updatedTodos[index].completed;
    setTodos(updatedTodos);
     };

  const handleDelete = (index) => {
    const updatedTodos = todos.filter((_, i) => i !== index);
    setTodos(updatedTodos);
  };

  
  

  return (
    <div className="app-container">
      <h1>🧾 My To-Do List</h1>
      <div className="input-row">
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Add a new task"
        />
        <button onClick={handleAdd}>Add</button>
      </div>

      <div className="list-section">
        <h3><AiOutlineClockCircle style={{ color: 'blue', fontSize: '20px', marginRight: '12px' }} />
 Active Tasks</h3>
        <ul>

          {todos.map((todo, index) => (
            !todo.completed?(
            
           <li key={index} className="todo-item">
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleComplete(index)}
              />
              <span className="todo-text">{todo.text}</span>
              <button className="delete-btn" onClick={() => handleDelete(index)}>Delete</button>
            </li>

          ):""))}
        </ul>

        <h3> <FaCheckCircle style={{ color: 'darkgreen', marginRight: '12px' }} />
 Completed Tasks</h3>
        <ul>

          {todos.map((todo, index) => (
             todo.completed?(
             <li key={index} className="todo-item">
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleComplete(index)}
              />
              <span className="todo-text completed">{todo.text}</span>
              <button className="delete-btn" onClick={() => handleDelete(index)}>Delete</button>
            </li>

          ):""))}
        </ul>

      </div>
    </div>

  );
}

export default App;
