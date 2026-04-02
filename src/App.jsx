import { useState } from "react";
import "./App.css";
import AddTodo from "./Component/AddTodo";
import TodoHeading from "./Component/TodoHeading";
import TodoItem from "./Component/TodoItem";
import Message from "./Component/Message";

function App() {
  const [Todoitem, setTodoitem] = useState([]);

  const handleNewItem = (itemname, itemDueDate) => {
    // console.log(`New item added: Name:${itemname} Date:${itemDueDate}`);

    const upadtedTodo = [...Todoitem, { Name: itemname, dueDate: itemDueDate }];
    setTodoitem(upadtedTodo);
  };

  return (
    <>
      <TodoHeading />
      <AddTodo onNewItem={handleNewItem} />
      {Todoitem.length === 0 && <Message />}
      <TodoItem key={Todoitem} TodoData={Todoitem} />
    </>
  );
}

export default App;
