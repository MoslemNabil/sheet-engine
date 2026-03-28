import React, { useState, useEffect, useRef } from 'react';

const Cell = ({ row, col, value, evaluateCell, onChange, isFocused, onFocus }) => {
  const [editing, setEditing] = useState(false);
  const [editValue, setEditValue] = useState(value || '');
  const inputRef = useRef(null);

  const displayValue = evaluateCell(value);

  useEffect(() => {
    setEditValue(value || '');
  }, [value]);

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
    }
  }, [editing]);

  const handleDoubleClick = () => {
    setEditing(true);
  };

  const handleBlur = () => {
    setEditing(false);
    if (editValue !== value) {
      onChange(row, col, editValue);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleBlur();
    }
  };

  return (
    <div
      dir="auto"
      className={`border-r border-gray-300 dark:border-gray-600 px-2 py-1 h-8 min-w-[100px] overflow-hidden whitespace-nowrap outline-none select-none flex items-center
        ${isFocused ? 'ring-2 ring-blue-500 z-10 relative bg-blue-50 dark:bg-blue-900/20' : 'bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 theme-base'}`}
      onDoubleClick={handleDoubleClick}
      onClick={() => onFocus(row, col)}
      tabIndex={0}
      onKeyDown={(e) => {
        if (!editing && e.key === 'Enter') {
          setEditing(true);
        }
      }}
    >
      {editing ? (
        <input
          ref={inputRef}
          className="w-full h-full outline-none bg-transparent dark:text-gray-100"
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          dir="auto"
        />
      ) : (
        <span>{displayValue !== null && displayValue !== undefined ? String(displayValue) : ''}</span>
      )}
    </div>
  );
};

export default Cell;