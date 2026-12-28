import { useState, useEffect, useRef, useOptimistic, startTransition } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);
  return (
    <section>
      <h2>Counter: {count}</h2>
      <button onClick={() => setCount(count - 1)}>-</button>
      <button onClick={() => setCount(count + 1)}>+</button>
    </section>
  );
}

function FocusInput() {
  const inputRef = useRef(null);
  return (
    <section>
      <h2>useRef focus</h2>
      <input ref={inputRef} placeholder="Type here" />
      <button onClick={() => inputRef.current.focus()}>Focus input</button>
    </section>
  );
}

function OptimisticList() {
  const [tasks, setTasks] = useState(["Learn React"]);
  const [shown, addShown] = useOptimistic(tasks, (list, text) => [...list, `${text} (saving...)`]);

  async function addTask(formData) {
    const text = formData.get("task");
    if (!text) return;
    addShown(text); // show at once
    await new Promise((done) => setTimeout(done, 2000)); // fake server delay
    startTransition(() => setTasks((list) => [...list, text]));
  }

  return (
    <section>
      <h2>useOptimistic</h2>
      <form action={addTask}>
        <input name="task" placeholder="New task" />
        <button>Add</button>
      </form>
      <ul>{shown.map((task, i) => <li key={i}>{task}</li>)}</ul>
    </section>
  );
}

export default function App() {
  return (
    <main>
      <Counter />
      <FocusInput />
      <OptimisticList />
    </main>
  );
}
