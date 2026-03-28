import React, { useState } from 'react';
import { Table, FunctionSquare } from 'lucide-react';
import Cell from './Cell';
import useSheet from '../hooks/useSheet';

const Grid = ({ initialData, config }) => {
  const { data, updateCell, evaluateCell } = useSheet(initialData || [], config);
  const [focusedCell, setFocusedCell] = useState(null);

  const numRows = config?.rows || 20;
  const numCols = config?.cols || 10;

  const handleFocus = (row, col) => {
    setFocusedCell({ row, col });
  };

  return (
    <div className="flex flex-col border border-gray-300 dark:border-gray-600 rounded shadow-sm bg-white dark:bg-gray-800" dir="auto">
      <div className="flex items-center gap-2 p-2 border-b border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200">
        <Table size={18} />
        <span className="font-semibold text-sm">SheetEngine Grid</span>
        <div className="flex-1" />
        <FunctionSquare size={18} title="Formula Mode" />
      </div>
      <div className="overflow-auto max-w-full max-h-screen bg-gray-50 dark:bg-gray-900 theme-bg">
        <div className="inline-block border-l border-gray-300 dark:border-gray-600">
          {Array.from({ length: numRows }).map((_, rowIndex) => (
            <div key={rowIndex} className="flex border-b border-gray-300 dark:border-gray-600">
              {Array.from({ length: numCols }).map((_, colIndex) => {
                const val = data[rowIndex] ? data[rowIndex][colIndex] : '';
                const isFocused = focusedCell?.row === rowIndex && focusedCell?.col === colIndex;

                return (
                  <Cell
                    key={`${rowIndex}-${colIndex}`}
                    row={rowIndex}
                    col={colIndex}
                    value={val}
                    evaluateCell={evaluateCell}
                    onChange={updateCell}
                    isFocused={isFocused}
                    onFocus={handleFocus}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Grid;