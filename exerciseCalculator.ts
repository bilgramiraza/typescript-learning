interface ExerciseValues {
  dailyTarget: number;
  dailyHrs: number[];
}

interface ExerciseResult {
  totalDays: number;
  trainingDays: number;
  targetHrs: number;
  avgHrs: number;
  targetReached: boolean;
  rating: 1 | 2 | 3;
  reason: string;
}

const parseExerciseArguments = (args: string[]): ExerciseValues => {
  if (args.length < 4)
    throw new Error(
      "Arguments Missing. Expected Syntax calculateBmi 2 1.5 [...]",
    );

  let dailyTarget: number = 0;
  const dailyHrs: number[] = [];

  if (!isNaN(Number(args[2]))) {
    dailyTarget = Number(args[2]);
  } else {
    throw new Error("Non Valid Numbers provided");
  }
  for (let i: number = 3; i < args.length; i++) {
    if (!isNaN(Number(args[i]))) {
      dailyHrs[i - 3] = Number(args[i]);
    } else {
      throw new Error("Non Valid Numbers provided");
    }
  }
  return {
    dailyTarget,
    dailyHrs,
  };
};

const calculateExercises = (
  dailyTarget: number,
  dailyHours: number[],
): ExerciseResult => {
  if (!dailyHours.length) throw new Error("Cannot Calculate with Zero Days");
  if (!dailyTarget) throw new Error("Target too Low, Aim Higher");

  const result: ExerciseResult = {
    totalDays: dailyHours.length,
    trainingDays: 0,
    targetHrs: dailyTarget,
    avgHrs: 0,
    targetReached: false,
    rating: 1,
    reason: "",
  };

  for (const day of dailyHours) {
    if (day) result.trainingDays++;
    result.avgHrs += day;
  }

  result.avgHrs /= result.totalDays;
  result.targetReached = result.avgHrs >= result.targetHrs;

  if (result.avgHrs < dailyTarget * 0.8) {
    result.rating = 1;
    result.reason = "Missed Target Hours by 20%";
  } else if (result.avgHrs >= dailyTarget * 1.2) {
    result.rating = 3;
    result.reason = "Overachieved Target Hours by 20%";
  } else {
    result.rating = 2;
    result.reason = "Hit Average Target Hours";
  }

  return result;
};

try {
  const { dailyTarget, dailyHrs }: ExerciseValues = parseExerciseArguments(
    process.argv,
  );
  console.log(calculateExercises(dailyTarget, dailyHrs));
} catch (err: unknown) {
  let ErrorMsg = "Something's wrong: ";
  if (err instanceof Error) ErrorMsg += err.message;
  console.error(ErrorMsg);
}

export default calculateExercises;
