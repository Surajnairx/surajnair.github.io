import React from "react";

export default function Toast({ message, visible }) {
  return (
    <div
      id="toast-msg"
      className={`brutalist-box bg-[#FF4D00] text-white border border-white px-5 py-3.5 font-mono-tech text-xs font-bold tracking-wider shadow-2xl ${
        visible ? "show" : ""
      }`}
    >
      {message}
    </div>
  );
}
