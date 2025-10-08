import React, { useState } from "react";

function ColorBoxes() {
  const [colors, setColors] = useState(Array(12).fill("white"));

  const handleClick = (index) => {
    const newColors = [...colors];
    newColors[index] = newColors[index] === "white" ? "skyblue" : "white";
    setColors(newColors);
  };

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 100px)",
        gap: "20px",
        justifyContent: "center",
        alignItems: "center",
        marginTop: "50px",
      }}
    >
      {colors.map((color, index) => (
        <div
          key={index}
          onClick={() => handleClick(index)}
          style={{
            width: "100px",
            height: "100px",
            backgroundColor: color,
            border: "2px solid black",
            cursor: "pointer",
          }}
        ></div>
      ))}
    </div>
  );
}

export default ColorBoxes;
