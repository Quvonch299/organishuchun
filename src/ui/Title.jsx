import React from "react";

export default function Title({ text }) {
  return (
    <h1 className="text-4xl font-bold text-gray-800 mb-4">
      {text}
    </h1>
  );
}
