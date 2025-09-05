interface ExerciseResult {
  totalDays: number,
  trainingDays: number,
  targetHrs: number,
  avgHrs: number,
  targetReached: boolean,
  rating: 1 | 2 | 3,
  reason: string,
};

const calculateExercises = (dailyHours: number[], dailyTarget: number): ExerciseResult => {
  if (!dailyHours.length) throw new Error('Cannot Calculate with Zero Days');
  if (!dailyTarget) throw new Error('Target too Low, Aim Higher');

  let result: ExerciseResult = {
    totalDays: dailyHours.length,
    trainingDays: 0,
    targetHrs: dailyTarget,
    avgHrs: 0,
    targetReached: false,
    rating: 1,
    reason: '',
  };

  for (let day of dailyHours) {
    if (day) result.trainingDays++;
    result.avgHrs += day;
  }

  result.avgHrs /= result.totalDays;
  result.targetReached = result.avgHrs >= result.targetHrs;

  if (result.avgHrs < (dailyTarget * 0.8)) {
    result.rating = 1;
    result.reason = 'Missed Target Hours by 20%';
  } else if (result.avgHrs >= (dailyTarget * 1.2)) {
    result.rating = 3;
    result.reason = 'Overachieved Target Hours by 20%';
  } else {
    result.rating = 2;
    result.reason = 'Hit Average Target Hours';
  }

  return result;
};

try {
  console.log(calculateExercises([3, 0, 2, 4.5, 0, 3, 1], 2));
} catch (err: unknown) {
  let ErrorMsg = 'Something\'s wrong: ';
  if (err instanceof Error) ErrorMsg += err.message;
  console.error(ErrorMsg);
}
