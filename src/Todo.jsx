import React from "react";

const Todo = ({ todoList, setTodoList }) => {
  const saveTodo = (e) => {
    e.preventDefault();

    const todo = e.target.todo.value;

    if (todo.trim() === "") return;

    setTodoList([
      ...todoList,
      {
        id: Date.now(),
        text: todo,
        completed: false,
      },
    ]);

    e.target.reset();
  };

  const toggleComplete = (id) => {
    const updatedTodo = todoList.map((todo) => {
      if (todo.id === id) {
        return {
          ...todo,
          completed: !todo.completed,
        };
      }

      return todo;
    });

    setTodoList(updatedTodo);
  };

  const deleteTodo = (id) => {
    const updatedTodo = todoList.filter((todo) => {
      return todo.id !== id;
    });
    setTodoList(updatedTodo);
  };

  return (
    <div className="">
      <h1 className="text-5xl font-bold flex justify-center text-white relative bottom-10">
        Todo List
      </h1>

      <form onSubmit={saveTodo} className="flex flex-col items-center gap-4">
        <div className="flex gap-2">
          <input
            type="text"
            name="todo"
            placeholder="Enter todo"
            className="h-10 w-145 bg-white text-black rounded-lg border-none outline-none focus:outline-none focus:ring-0 px-4 text-xl placeholder:text-gray-400 placeholder:text-2xl placeholder:font-semibold flex justify-center items-center"
          />

          <button
            type="submit"
            className="bg-white text-black rounded-lg text-2xl px-3 py-1 cursor-pointer active:scale-95"
          >
            Add
          </button>
        </div>
      </form>
      <div className="min-h-100 min-w-170 bg-white border border-black pt-10 mt-10 rounded-lg">
        <div className="mt-5 px-10">
          {todoList.map((todo) => {
            return (
              <div
                key={todo.id}
                className="h-15  flex items-center justify-between border-b py-4"
              >
                <button
                  onClick={() => toggleComplete(todo.id)}
                  className="cursor-pointer active:scale-95"
                >
                  ✔
                </button>

                <h2
                  className={todo.completed ? "line-through text-gray-400" : ""}
                >
                  {todo.text}
                </h2>

                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="cursor-pointer active:scale-95"
                >
                  ✖
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Todo;
