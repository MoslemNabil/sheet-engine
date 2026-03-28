import { NodeTypes } from './Parser';

class Evaluator {
  constructor(getCellValue) {
    this.getCellValue = getCellValue; 
  }

  evaluate(ast, visited = new Set()) {
    if (!ast) return null;

    switch (ast.type) {
      case NodeTypes.LITERAL:
        return ast.value;

      case NodeTypes.CELL_REF:
        if (visited.has(ast.ref)) {
          return '#REF!';
        }
        visited.add(ast.ref);
        const resolvedAst = this.getCellValue(ast.ref);
        return this.evaluate(resolvedAst, new Set(visited));

      case NodeTypes.BINARY_EXPR: {
        const left = this.evaluate(ast.left, visited);
        const right = this.evaluate(ast.right, visited);
        switch (ast.operator) {
          case '+': return Number(left) + Number(right);
          case '-': return Number(left) - Number(right);
          case '*': return Number(left) * Number(right);
          case '/': return Number(right) === 0 ? '#DIV/0!' : Number(left) / Number(right);
          case '=': return left === right;
          case '>': return left > right;
          case '<': return left < right;
          default: return null;
        }
      }

      case NodeTypes.FUNCTION: {
        return this.evaluateFunction(ast.name, ast.args, visited);
      }

      default:
        return null;
    }
  }

  evaluateFunction(name, args, visited) {
    const evaluatedArgs = args.map(arg => this.evaluate(arg, visited));
    switch (name.toUpperCase()) {
      case 'SUM':
        return evaluatedArgs.reduce((sum, val) => sum + (Number(val) || 0), 0);
      case 'IF':
        return evaluatedArgs[0] ? evaluatedArgs[1] : evaluatedArgs[2];
      case 'VLOOKUP':
        return '#VLOOKUP_NOT_IMPLEMENTED';
      case 'INDEX':
        return '#INDEX_NOT_IMPLEMENTED';
      case 'MATCH':
        return '#MATCH_NOT_IMPLEMENTED';
      default:
        return `#NAME?`;
    }
  }
}

export default Evaluator;