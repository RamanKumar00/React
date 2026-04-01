import AppName from "./Components/AppName";
import AddTodo from "./Components/AddTodo";
import TodoItems from "./Components/TodoItems";
import styles from "./components/styles.module.css";
function App() {
  const todoItems = [
    {
      name: "Buy Milk",
      duedate: "4/10/2023",
    },
    {
      name: "Go to college",
      duedate: "4/10/2023",
    },
    {
      name: "Like this veido",
      duedate: "Right Now",
    },
  ];
  return (
    <center className="to-do container">
      <AppName />
      <AddTodo />
      <TodoItems todoItems={todoItems}></TodoItems>
    </center>
  );
}

export default App;
