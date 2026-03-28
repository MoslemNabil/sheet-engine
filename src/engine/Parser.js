// AST Node Types
export const NodeTypes = {
  LITERAL: 'LITERAL',
  CELL_REF: 'CELL_REF',
  FUNCTION: 'FUNCTION',
  BINARY_EXPR: 'BINARY_EXPR',
};

class Parser {
  constructor(formula) {
    this.formula = formula;
    this.pos = 0;
  }

  parse() {
    if (typeof this.formula !== 'string' || !this.formula.startsWith('=')) {
      return { type: NodeTypes.LITERAL, value: this.formula };
    }
    this.pos = 1; // Skip '='
    return this.parseExpression();
  }

  parseExpression() {
    let term = this.parseTerm();
    
    this.skipWhitespace();
    while (this.pos < this.formula.length) {
      const char = this.peek();
      if (char === '+' || char === '-' || char === '*' || char === '/' || char === '=' || char === '>' || char === '<') {
        const operator = this.consume();
        const right = this.parseTerm();
        term = {
          type: NodeTypes.BINARY_EXPR,
          operator,
          left: term,
          right,
        };
        this.skipWhitespace();
      } else {
        break;
      }
    }
    
    return term;
  }

  parseTerm() {
    this.skipWhitespace();
    
    // Function (e.g., SUM(A1:B2))
    const funcMatch = this.formula.substring(this.pos).match(/^[A-Z]+\(/);
    if (funcMatch) {
      const funcName = funcMatch[0].slice(0, -1);
      this.pos += funcMatch[0].length;
      const args = [];
      while (this.pos < this.formula.length && this.peek() !== ')') {
        if (this.peek() === ',') {
          this.consume(); // Skip comma
        }
        args.push(this.parseExpression());
        if (this.peek() === ':') {
           this.consume();
           // Simplified range representation
           args.push(this.parseTerm()); 
        }
      }
      if (this.peek() === ')') this.consume(); // consume ')'
      return { type: NodeTypes.FUNCTION, name: funcName, args };
    }

    // Cell Ref (e.g., A1)
    const cellMatch = this.formula.substring(this.pos).match(/^[A-Z]+[0-9]+/);
    if (cellMatch) {
      const ref = cellMatch[0];
      this.pos += ref.length;
      return { type: NodeTypes.CELL_REF, ref };
    }

    // Literal Number
    const numMatch = this.formula.substring(this.pos).match(/^-?[0-9]+(\.[0-9]+)?/);
    if (numMatch) {
      const num = parseFloat(numMatch[0]);
      this.pos += numMatch[0].length;
      return { type: NodeTypes.LITERAL, value: num };
    }

    // Literal String
    const strMatch = this.formula.substring(this.pos).match(/^"[^"]*"/);
    if (strMatch) {
       const str = strMatch[0].slice(1, -1);
       this.pos += strMatch[0].length;
       return { type: NodeTypes.LITERAL, value: str };
    }

    // Just consume something if we are stuck to avoid infinite loop
    if (this.pos < this.formula.length) this.consume();
    return null;
  }

  peek() {
    return this.formula[this.pos];
  }

  consume() {
    return this.formula[this.pos++];
  }

  skipWhitespace() {
    while (this.pos < this.formula.length && this.formula[this.pos] === ' ') {
      this.pos++;
    }
  }
}

export default Parser;