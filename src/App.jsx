import React, { useState } from "react";

function App() {
  const [list, setList] = useState([
    "C Programming",
    "Python",
    "Java",
    "Data Structures",
    "Web Development"
  ]);

  const onDragStart = (e, pos) => {
    e.dataTransfer.setData("pos", pos);
  };

  const onDrop = (e, pos) => {
    const from = e.dataTransfer.getData("pos");
    const arr = [...list];
    const item = arr.splice(from, 1)[0];
    arr.splice(pos, 0, item);
    setList(arr);
  };

  return (
    <div>
      <h3>Course List</h3>
      {list.map((item, i) => (
        <div
          key={i}
          draggable
          onDragStart={(e) => onDragStart(e, i)}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => onDrop(e, i)}
          style={{
            padding: "6px",
            margin: "4px",
            border: "1px solid black",
            width: "180px"
          }}
        >
          {item}
        </div>
      ))}
    </div>
  );
}

export default App;
