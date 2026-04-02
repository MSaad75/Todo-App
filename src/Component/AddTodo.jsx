import React, { useState } from "react";

const AddTodo = ({ onNewItem }) => {
  const [Name, setName] = useState();
  const [Date, setDate] = useState();

  const handleChangeName = (event) => {
    setName(event.target.value);
  };

  const handleChangeDate = (event) => {
    setDate(event.target.value);
  };

  const handleChangebutton = () => {
    onNewItem(Name, Date);
    setName("");
    setDate("");
  };

  return (
    <div>
      <div className="container text-center">
        <div className="row">
          <div className="col-sm-6">
            <input
              type="text"
              placeholder="Enter a Name"
              value={Name}
              onChange={handleChangeName}
            />
          </div>

          <div className="col-sm-4">
            <input type="date" onChange={handleChangeDate} />
          </div>

          <div className="col-sm-2">
            <button
              type="button"
              className="btn btn-success"
              value={Date}
              onClick={handleChangebutton}
            >
              Add <i className="bi bi-battery-charging"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddTodo;
