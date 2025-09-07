import React, { useState } from "react";
import "./Todo.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "bootstrap/dist/css/bootstrap.min.css";

const Todo = () => {
  const [addvalue, setAddValue] = useState("");
  const [data, setData] = useState([]);

  const handleAdd = () => {
    if (addvalue.trim() !== "") {
      console.log(addvalue, "kkk");
      setData([...data, addvalue]);
      setAddValue(""); // clear input after add
    }
  };

  const handleremove = (index) => {
    const remove = data.filter((item, indexitem) => indexitem != index);

    setData(remove);
  };

  return (
    <div className="todo-container">
      <nav class="navbar bg-dark fixed-top">
        <div class="container-fluid d-flex justify-content-center">
            <h1 class="navbar-brand mb-0 text-white">To do List</h1>
        </div>
    </nav>
      <h1 className="text-center textcolor fw-bold h1tag" >
        Your task, your progress...
      </h1>
      <div className="inputtag">
        <div className="input-group mb-3 textbox">
          <input
            type="text"
            className="form-control w-25"
            placeholder="Enter task"
            aria-label="Task input"
            onChange={(e) => setAddValue(e.target.value)}
            value={addvalue}
          />
          <span className="input-group-text" id="basic-addon2">
            <button className="btn btn-dark ms-3" onClick={handleAdd}>
              Add
            </button>
          </span>
        </div>
      </div>

      {/* Show added tasks */}
      <ul className="list-group mt-5 list">
        {data.map((item, index) => (
          <li
            key={index}
            className="list-group-item d-flex justify-content-between align-items-center "
          style={{ width: "500px" }}>
            {item}{" "}
            <button
              className="btn btn fs-2 btn-sm "
              onClick={() => handleremove(index)}
            >
              <i class="bi bi-trash"></i>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Todo;
