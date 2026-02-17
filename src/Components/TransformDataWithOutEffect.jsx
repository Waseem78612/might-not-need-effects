import { useState } from "react";

export default function TransformDataWithOutEffect() {
  const [todos, setTodos] = useState(initialTodos);
  const [showActive, setShowActive] = useState(false);

  // ✅ Computed during render - no Effect needed!
  const activeTodos = todos.filter((todo) => !todo.completed);

  // ✅ Also computed during render
  const visibleTodos = showActive ? activeTodos : todos;

  return (
    <div
      className="
      min-h-fit h-auto max-h-full
      w-full max-w-2xl mx-auto
      p-5
      bg-gradient-to-br from-gray-50 to-gray-100
      dark:from-gray-900 dark:to-gray-800
      text-gray-900 dark:text-gray-100
      rounded-2xl shadow-xl dark:shadow-gray-900/50
      transition-all duration-300
      my-6 md:my-8 lg:my-10
    "
    >
      {/* Header Section */}
      <div
        className="
        text-center mb-8 md:mb-10 lg:mb-12
        pb-4 md:pb-5 lg:pb-6
        border-b-2 border-gray-300 dark:border-gray-700
      "
      >
        <h1
          className="
          text-[clamp(1.5rem,5vw,3.5rem)]
          font-bold
          text-gray-800 dark:text-white
          mb-3
          flex flex-wrap items-center justify-center gap-x-2 gap-y-1
        "
        >
          <span className="text-blue-500 dark:text-blue-400">📋</span>
          <span>Todo</span>
          <span>List</span>
        </h1>
        <p
          className="
          text-[clamp(0.75rem,2.5vw,1.125rem)]
          text-gray-600 dark:text-gray-400
        "
        >
          Transform data without Effects
        </p>
      </div>

      {/* Stats Cards */}
      <div
        className="
        grid grid-cols-2 sm:grid-cols-4
        gap-2 sm:gap-4
        mb-8 md:mb-10 lg:mb-12
      "
      >
        <div
          className="
          p-2 sm:p-4
          bg-white dark:bg-gray-800
          rounded-lg sm:rounded-xl
          border border-gray-200 dark:border-gray-700
          shadow-md
          text-center
          hover:shadow-lg transition-shadow
        "
        >
          <div className="text-lg sm:text-2xl mb-1">📋</div>
          <div className="text-[10px] sm:text-sm text-gray-500 dark:text-gray-400">
            Total
          </div>
          <div className="text-xs sm:text-base md:text-lg font-bold text-blue-600 dark:text-blue-400">
            {todos.length}
          </div>
        </div>

        <div
          className="
          p-2 sm:p-4
          bg-white dark:bg-gray-800
          rounded-lg sm:rounded-xl
          border border-gray-200 dark:border-gray-700
          shadow-md
          text-center
          hover:shadow-lg transition-shadow
        "
        >
          <div className="text-lg sm:text-2xl mb-1">✅</div>
          <div className="text-[10px] sm:text-sm text-gray-500 dark:text-gray-400">
            Completed
          </div>
          <div className="text-xs sm:text-base md:text-lg font-bold text-green-600 dark:text-green-400">
            {todos.length - activeTodos.length}
          </div>
        </div>

        <div
          className="
          p-2 sm:p-4
          bg-white dark:bg-gray-800
          rounded-lg sm:rounded-xl
          border border-gray-200 dark:border-gray-700
          shadow-md
          text-center
          hover:shadow-lg transition-shadow
        "
        >
          <div className="text-lg sm:text-2xl mb-1">⏳</div>
          <div className="text-[10px] sm:text-sm text-gray-500 dark:text-gray-400">
            Active
          </div>
          <div className="text-xs sm:text-base md:text-lg font-bold text-yellow-600 dark:text-yellow-400">
            {activeTodos.length}
          </div>
        </div>

        <div
          className="
          p-2 sm:p-4
          bg-white dark:bg-gray-800
          rounded-lg sm:rounded-xl
          border border-gray-200 dark:border-gray-700
          shadow-md
          text-center
          hover:shadow-lg transition-shadow
        "
        >
          <div className="text-lg sm:text-2xl mb-1">👁️</div>
          <div className="text-[10px] sm:text-sm text-gray-500 dark:text-gray-400">
            Showing
          </div>
          <div className="text-xs sm:text-base md:text-lg font-bold text-purple-600 dark:text-purple-400">
            {showActive ? "Active" : "All"}
          </div>
        </div>
      </div>

      {/* Main Todo Section */}
      <div
        className="
        min-h-fit h-auto max-h-full
        w-full
        mb-8 md:mb-10 lg:mb-12
        p-4 sm:p-6
        bg-white dark:bg-gray-800
        rounded-xl
        border border-gray-200 dark:border-gray-700
        shadow-lg
      "
      >
        {/* Filter Toggle */}
        <div className="mb-6">
          <label
            className="
            flex items-center gap-3
            p-3 sm:p-4
            bg-gray-50 dark:bg-gray-900/50
            rounded-lg
            border border-gray-200 dark:border-gray-700
            cursor-pointer
          "
          >
            <input
              type="checkbox"
              checked={showActive}
              onChange={(e) => setShowActive(e.target.checked)}
              className="
                w-4 h-4 sm:w-5 sm:h-5
                text-blue-600 dark:text-blue-400
                bg-white dark:bg-gray-900
                border-gray-300 dark:border-gray-600
                rounded
                focus:ring-blue-500 dark:focus:ring-blue-400
                cursor-pointer
              "
            />
            <span
              className="
              text-[clamp(0.875rem,2vw,1rem)] sm:text-[clamp(1rem,2.5vw,1.125rem)]
              text-gray-700 dark:text-gray-300
            "
            >
              Show only active todos
            </span>
          </label>
        </div>

        {/* Add Todo Section */}
        <div className="mb-6">
          <h3
            className="
            text-[clamp(1rem,2.5vw,1.25rem)] sm:text-[clamp(1.125rem,3vw,1.375rem)]
            font-semibold
            text-gray-800 dark:text-white
            mb-3
          "
          >
            Add New Todo
          </h3>
          <NewTodo onAdd={(newTodo) => setTodos([...todos, newTodo])} />
        </div>

        {/* Todo List */}
        <div>
          <h3
            className="
            text-[clamp(1rem,2.5vw,1.25rem)] sm:text-[clamp(1.125rem,3vw,1.375rem)]
            font-semibold
            text-gray-800 dark:text-white
            mb-3
          "
          >
            {showActive ? "Active Todos" : "All Todos"}
          </h3>

          {visibleTodos.length === 0 ? (
            <p
              className="
              text-center py-8
              text-[clamp(0.875rem,2vw,1rem)]
              text-gray-500 dark:text-gray-400
              italic
            "
            >
              No todos to display
            </p>
          ) : (
            <ul className="space-y-2">
              {visibleTodos.map((todo) => (
                <li
                  key={todo.id}
                  className="
                    p-3 sm:p-4
                    bg-gray-50 dark:bg-gray-900/50
                    rounded-lg
                    border border-gray-200 dark:border-gray-700
                    text-[clamp(0.875rem,2vw,1rem)] sm:text-[clamp(1rem,2.5vw,1.125rem)]
                  "
                >
                  {todo.completed ? (
                    <span className="flex items-center gap-2">
                      <span className="text-green-500">✅</span>
                      <span className="line-through text-gray-500 dark:text-gray-400">
                        {todo.text}
                      </span>
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <span className="text-yellow-500">⏳</span>
                      <span className="text-gray-800 dark:text-gray-200">
                        {todo.text}
                      </span>
                    </span>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Footer */}
      <div
        className="
        mt-8 md:mt-10 lg:mt-12
        pt-4 md:pt-5 lg:pt-6
        border-t-2 border-gray-300 dark:border-gray-700
        text-center
        text-[clamp(0.875rem,2vw,1rem)] sm:text-[clamp(1rem,2.5vw,1.125rem)]
      "
      >
        <footer
          className="
          inline-block
          px-4 py-2 sm:px-6 sm:py-3
          bg-blue-50 dark:bg-blue-900/20
          text-blue-700 dark:text-blue-300
          rounded-full
          font-medium
        "
        >
          📊 {activeTodos.length} todo{activeTodos.length !== 1 ? "s" : ""} left
        </footer>
      </div>

      {/* Info Message */}
      <div
        className="
        mt-4
        p-3 sm:p-4
        bg-green-50 dark:bg-green-900/20
        rounded-lg
        border border-green-200 dark:border-green-800
        text-[clamp(0.75rem,1.5vw,0.875rem)]
        text-green-700 dark:text-green-300
        flex items-start gap-2
      "
      >
        <span className="text-lg">💡</span>
        <div>
          <strong>No Effects needed!</strong> All data is computed during
          render:
          <ul className="list-disc list-inside mt-1 space-y-1">
            <li>
              <code className="px-1 bg-green-100 dark:bg-green-800 rounded">
                activeTodos
              </code>{" "}
              - filter during render
            </li>
            <li>
              <code className="px-1 bg-green-100 dark:bg-green-800 rounded">
                visibleTodos
              </code>{" "}
              - conditional during render
            </li>
            <li>
              <code className="px-1 bg-green-100 dark:bg-green-800 rounded">
                footer
              </code>{" "}
              - computed value in JSX
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function NewTodo({ onAdd }) {
  const [text, setText] = useState("");

  function handleAddClick() {
    if (text.trim()) {
      setText("");
      onAdd(createTodo(text));
    }
  }

  return (
    <div className="flex gap-2 sm:gap-3">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyPress={(e) => e.key === "Enter" && handleAddClick()}
        placeholder="Enter a new todo..."
        className="
          flex-1
          px-3 py-2 sm:px-4 sm:py-3
          text-[clamp(0.875rem,2vw,1rem)] sm:text-[clamp(1rem,2.5vw,1.125rem)]
          bg-gray-50 dark:bg-gray-900
          text-gray-900 dark:text-gray-100
          placeholder-gray-400 dark:placeholder-gray-500
          border border-gray-300 dark:border-gray-600
          rounded-lg
          focus:outline-none focus:ring-2
          focus:ring-blue-500 dark:focus:ring-blue-400
          focus:border-transparent
          transition-all duration-200
        "
      />
      <button
        onClick={handleAddClick}
        disabled={!text.trim()}
        className={`
          px-4 py-2 sm:px-6 sm:py-3
          text-[clamp(0.875rem,2vw,1rem)] sm:text-[clamp(1rem,2.5vw,1.125rem)]
          font-semibold
          rounded-lg
          shadow-md hover:shadow-lg
          transition-all duration-200
          transform hover:scale-[1.02]
          flex items-center justify-center gap-2
          ${
            text.trim()
              ? "bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 dark:from-blue-600 dark:to-blue-700 dark:hover:from-blue-700 dark:hover:to-blue-800 text-white"
              : "bg-gray-300 dark:bg-gray-600 text-gray-500 dark:text-gray-400 cursor-not-allowed opacity-50"
          }
        `}
      >
        <span>➕</span>
        Add
      </button>
    </div>
  );
}

let nextId = 0;

function createTodo(text, completed = false) {
  return {
    id: nextId++,
    text,
    completed,
  };
}

const initialTodos = [
  createTodo("Get apples", true),
  createTodo("Get oranges", true),
  createTodo("Get carrots"),
];
