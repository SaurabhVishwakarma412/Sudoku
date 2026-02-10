import React, { useState } from "react";

const App = () => {
  const [grid, setGrid] = useState(Array(81).fill(0));

  return (
    <div className="bg-purple-200 min-h-screen">
      <h1 className="bg-amber-200 p-4 text-6xl font-bold text-center">
        SUDOKU
      </h1>

      <div className="flex flex-col items-center mt-6 gap-6">

        {/* Sudoku Board */}
        <div className="grid grid-cols-9 bg-black p-1 rounded-xl">
            {grid.map((cell, i) => {
                const row = Math.floor(i / 9);
                const col = i % 9;

                return (
                <div
                    key={i}
                    className={`w-14 h-14 flex items-center justify-center
                    text-2xl font-bold bg-purple-400 border border-black
                    ${row % 3 === 2 && row !== 8 ? "border-b-4" : ""}
                    ${col % 3 === 2 && col !== 8 ? "border-r-4" : ""}
                    `}
                >
                    {cell !== 0 ? cell : ""}
                </div>
                );
            })}
        </div>


        {/* Number Pad */}
        <div className="grid grid-cols-9 gap-2">
          {[1,2,3,4,5,6,7,8,9].map(num => (
            <button
              key={num}
              className="text-2xl p-3 bg-blue-500 rounded-xl hover:bg-blue-600"
            >
              {num}
            </button>
          ))}
        </div>

      </div>
    </div>
  );
};

export default App;
