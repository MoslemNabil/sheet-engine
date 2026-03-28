import { useState, useCallback, useMemo } from 'react';
import Parser from '../engine/Parser';
import Evaluator from '../engine/Evaluator';

const useSheet = (initialData, config) => {
  const [data, setData] = useState(initialData || []);

  const getCellValue = useCallback((ref) => {
    try {
      const colStrMatch = ref.match(/^[A-Z]+/);
      const rowStrMatch = ref.match(/[0-9]+/);
      if (!colStrMatch || !rowStrMatch) return { type: 'LITERAL', value: null };

      const colStr = colStrMatch[0];
      const rowStr = rowStrMatch[0];
      
      let col = 0;
      for (let i = 0; i < colStr.length; i++) {
        col = col * 26 + (colStr.charCodeAt(i) - 64);
      }
      col -= 1;
      const row = parseInt(rowStr, 10) - 1;

      if (data[row] && data[row][col] !== undefined) {
        const rawValue = data[row][col];
        if (typeof rawValue === 'string' && rawValue.startsWith('=')) {
          const parser = new Parser(rawValue);
          return parser.parse();
        }
        return { type: 'LITERAL', value: rawValue };
      }
    } catch(e) {
       console.error(e);
    }
    return { type: 'LITERAL', value: null };
  }, [data]);

  const evaluator = useMemo(() => new Evaluator(getCellValue), [getCellValue]);

  const evaluateCell = useCallback((value) => {
    if (typeof value === 'string' && value.startsWith('=')) {
      try {
        const parser = new Parser(value);
        const ast = parser.parse();
        return evaluator.evaluate(ast);
      } catch (e) {
        return '#ERROR!';
      }
    }
    return value;
  }, [evaluator]);

  const updateCell = useCallback((row, col, value) => {
    setData((prev) => {
      const newData = [...prev];
      if (!newData[row]) {
        newData[row] = [];
      }
      const newRow = [...newData[row]];
      newRow[col] = value;
      newData[row] = newRow;
      return newData;
    });
  }, []);

  return { data, updateCell, evaluateCell };
};

export default useSheet;