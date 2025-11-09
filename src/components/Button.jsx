import { useState } from "react";

function Button({ btnName, onClick, type = "button", disabled = false }) {
  const getButtonStyle = () => {
    switch (btnName.toLowerCase()) {
      case "add":
        return { backgroundColor: "grey", color: "white" };
      case "save":
        return { backgroundColor: "grey", color: "white" };
      case "edit":
        return { backgroundColor: "grey", color: "white" };
      case "cancel":
        return { backgroundColor: "grey", color: "white" };
      case "delete":
        return {
          backgroundColor: disabled ? "#cccccc" : "grey",
          color: "white",
          cursor: disabled ? "not-allowed" : "pointer",
        };
      default:
        return {};
    }
  };

  return (
    <>
      <button
        type={type}
        onClick={onClick}
        disabled={disabled}
        style={getButtonStyle()}
      >
        {btnName}
      </button>
    </>
  );
}

export default Button;
