import React, { useState } from 'react';

function App() {

  const [inputValue, setInputValue] = useState("");
  const [Todos, setTodos] = useState([]);

  const handleAddTodo = () => {
    if(inputValue.trim() === "") {
      alert("Please enter a todo item.");
      return;
    }

    setTodos(prev => {
      const newTodo = {
        text: inputValue,
        completed: false
      }
      return [...prev, newTodo];
    })

    setInputValue(""); // Clear input after adding
  }

  const handleToggle = (index) => {
    setTodos(prev =>
      prev.map((todo, idx) =>
        idx === index ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }

  const handleDelete = (index) => {
    setTodos(prev => prev.filter((_, idx) => idx !== index));
  }

  const handleEnter = (e) => {
    e.key === 'Enter' ? handleAddTodo() : null;
  }

  return (
    <>
      <div className="h-fit min-w-[700px] p-4">
        <div className="flex justify-between items-center">
          <input type="text" name="writeTodo" value={inputValue} onKeyDown={(e) => handleEnter(e)} onChange={(e) => {setInputValue(e.target.value)}} placeholder="Write Todo..." id="" className="w-[88%] border-[rgb(23,29,53)] border-2 rounded-lg h-14 bg-[rgba(124,124,124,0.25)] p-2"/>
          <button className="bg-green-700 h-12 w-16 rounded-lg cursor-pointer" onClick={handleAddTodo}>Add</button>
        </div>

          <div className="p-1">
            {Todos.map((todo, idx) => {
              return (
                  <div
                    key={idx} 
                    className="bg-[#b14c93] flex justify-between items-center my-2 rounded-md p-4"
                  >
                  <input type="checkbox" className='mr-2' checked={todo.completed} onChange={() => handleToggle(idx)}/>
                  <h1 className={`flex-1 ${(todo.completed)?"line-through":""}`}>{todo.text}</h1>
                  <button className="ml-2 text-white font-bold" onClick={() => handleDelete(idx)}>X</button>
                  </div>
            )
          })}
          </div>
        </div>
    </>
  )
}

export default App
