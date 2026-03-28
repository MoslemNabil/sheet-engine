# SheetEngine

SheetEngine is a standalone, open-source React component library providing a Reactive Spreadsheet Emulator and a V9.2 AST Formula Engine. Extracted from the core "Brain" of SheetQuest, it offers a zero-dependency, functional React component library.

## Features
- **FormulaParser**: A recursive-descent parser that builds an Abstract Syntax Tree (AST), supporting basic arithmetic, logic gating, and key functions (`SUM`, `IF`, `VLOOKUP`, `INDEX`, `MATCH`). Includes logic to prevent circular references.
- **ReactiveGrid**: A functional React component built with Tailwind CSS, supporting real-time re-calculation, keyboard navigation, and cell focus.
- **Styling**: Exclusively uses Tailwind CSS utility classes and implements CSS variables for easy theming (Green, Dark, and Pink modes).
- **Internationalization**: Full support for bilingual `dir="auto"` logic across all UI elements.

## Installation

```bash
npm install sheet-engine
# or
yarn add sheet-engine
```

## Quick Start

```jsx
import React from 'react';
import { Grid } from 'sheet-engine';

const App = () => {
  const initialData = [
    ['Header 1', 'Header 2', 'Total'],
    [10, 20, '=SUM(A2:B2)'],
    [5, 15, '=SUM(A3:B3)'],
  ];

  return (
    <div className="p-4">
      <Grid initialData={initialData} config={{ rows: 10, cols: 5 }} />
    </div>
  );
};

export default App;
```

## Components

### `<Grid />`
The main spreadsheet UI component.

**Props:**
- `initialData` (Array of Arrays): The starting data for the spreadsheet.
- `config` (Object): Configuration options (e.g., `rows`, `cols`).

### `<Cell />`
Individual cell logic component used internally by `<Grid />`. Handles editing, focus, and formula evaluation rendering.

## Hooks

### `useSheet(initialData, config)`
Global state management hook for the grid.

**Returns:**
- `data`: Current 2D array representing the spreadsheet state.
- `updateCell(row, col, value)`: Function to update a specific cell.
- `evaluateCell(value)`: Function to parse and evaluate a formula or return literal value.

## Engine

### `Parser`
The AST Logic. Parses string formulas (e.g., `"=SUM(A1, B2)"`) into an Abstract Syntax Tree.

### `Evaluator`
The Calculation Brain. Evaluates an AST, resolving cell references and computing functions.

## Development

This library is decoupled from any backend logic (e.g., Firebase) and does not contain proprietary Badge or XP logic.
