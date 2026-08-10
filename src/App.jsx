import React, { useState } from "react";
import Todo from "./Todo";
import Img from "./assets/Mountain.png";

const App = () => {
  const [todoList, setTodoList] = useState([]);
  return (
    <div className="min-h-screen bg-white text-4xl flex justify-center">
      <div
        className="relative h-100 min-w-full bg-purple-50 bg-cover bg-center"
        style={{
          backgroundImage: `url(${Img})`,
        }}
      >
        <div className="absolute inset-0 bg-purple-500/40"></div>
        <div className="flex justify-center mt-20 relative z-10">
          <Todo todoList={todoList} setTodoList={setTodoList} />
        </div>
      </div>
    </div>
  );
};

export default App;
