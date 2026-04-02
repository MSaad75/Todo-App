import React from "react";
// import TodoRender from "./TodoRender";

const TodoItem = ({ TodoData }) => {
  return (
    <div className="container text-center">
      {TodoData.map((item) => (
        // <TodoRender todoName={item.Name} todoDate={item.dueDate} />

        <div className="row">
          <div className="col-sm-6">{item.Name}</div>
          <div className="col-sm-4">{item.dueDate}</div>
          <div className="col-sm-2">
            <button type="button" className="btn btn-danger">
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TodoItem;
