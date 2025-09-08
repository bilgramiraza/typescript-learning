interface MultiplyValues {
  value1: number;
  value2: number;
}

const parseMultiplyArguments = (args: string[]): MultiplyValues => {
  if (args.length < 4)
    throw new Error("Arguments Missing. Expected Syntax 'multiply 5 5 '");
  if (args.length > 4)
    throw new Error("Arguments Missing. Expected Syntax 'multiply 5 5 '");

  if (!isNaN(Number(args[2])) && !isNaN(Number(args[3]))) {
    return {
      value1: Number(args[2]),
      value2: Number(args[3]),
    };
  } else {
    throw new Error("No Valid Numbers provided");
  }
};

const multiplicator = (a: number, b: number, printText: string): void => {
  console.log(printText + a * b);
};

try {
  const { value1, value2 } = parseMultiplyArguments(process.argv);
  multiplicator(value1, value2, `${value1} * ${value2} = `);
} catch (err: unknown) {
  let ErrorMsg = "Something's wrong: ";
  if (err instanceof Error) ErrorMsg += err.message;
  console.error(ErrorMsg);
}
