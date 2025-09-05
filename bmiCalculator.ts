
const calculateBmi = (height: number, weight: number): string => {
  if (!height || !weight) throw new Error('Invalid Height/Weight Provided');
  const bmi: number = weight / ((height / 100) ** 2);

  if (bmi < 16) return 'Underweight (Severe thinness)';
  else if (bmi >= 16 && bmi < 17) return 'Underweight (Moderate thinness)';
  else if (bmi >= 17 && bmi < 18.5) return 'Underweight (Mild thinness)';
  else if (bmi >= 18.5 && bmi < 25) return 'Normal Range';
  else if (bmi >= 25 && bmi < 30) return 'Overweight (Pre-Obese)';
  else if (bmi >= 30 && bmi < 35) return 'Obese (Class I)';
  else if (bmi >= 35 && bmi < 40) return 'Obese (Class II)';
  else return 'Obese (Class III)';
};

try {
  console.log(calculateBmi(180, 74));
  // console.log(calculateBmi(180, NaN));
} catch (err: unknown) {
  let ErrorMsg = 'Something\'s wrong: ';
  if (err instanceof Error) ErrorMsg += err.message;
  console.error(ErrorMsg);
}
