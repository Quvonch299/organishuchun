import React from 'react'

export default function Buttom({ label, onClick}) {
  return (
    <button
      onClick={onClick}
      className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-xl shadow hover:bg-blue-700 transition"
    >
      {label}
    </button>
)
}
