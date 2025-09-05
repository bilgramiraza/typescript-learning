type Operation = '*' | '+' | '/';
type Result = number;

interface CalculatorValues {
  value1: number,
  value2: number,
  operator: Operation,
};

const parseCalculatorArguments = (args: string[]): CalculatorValues => {
  if (args.length < 5) throw new Error('Arguments Missing. Expected Syntax \'calculator 5 5 \'+\'\'');
  if (args.length > 5) throw new Error('Arguments Missing. Expected Syntax \'calculator 5 5 \'+\'\'');

  let values: Partial<CalculatorValues> = {};
  if (!isNaN(Number(args[2])) && !isNaN(Number(args[3]))) {
    values.value1 = Number(args[2]);
    values.value2 = Number(args[3]);
  } else {
    throw new Error('No Valid Numbers provided');
  }

  if (args[4] === '*' || args[4] === '+' || args[4] === '/') {
    values.operator = args[4];
  } else {
    throw new Error('Invalid Operator provided');
  }

  return values as CalculatorValues;
};

const calculator = (a: number, b: number, op: Operation): Result => {
  switch (op) {
    case '*':
      return a * b;
    case "+":
      return a + b;
    case "/":
      if (!b) throw new Error('Cannot divide by zero');
      return a / b;
    default:
      throw new Error('Unexpected Operator in Calculation Area');
  }
};

try {
  const { value1, value2, operator }: CalculatorValues = parseCalculatorArguments(process.argv);

  console.log(calculator(value1, value2, operator));
  // console.log(calculator(2, 0, '/'));
  // console.log(calculator(2, 4, '-'));
} catch (err: unknown) {
  let ErrorMsg = 'Something\'s wrong: ';
  if (err instanceof Error) ErrorMsg += err.message;
  console.error(ErrorMsg);
}
