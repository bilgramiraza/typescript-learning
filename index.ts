import express from "express";
import calculateBmi from "./bmiCalculator";
import calculator, { Operation } from "./calculator";
import calculateExercises from "./exerciseCalculator";

const app = express();
app.use(express.json());

app.get("/ping", (_req, res) => {
  console.log("pong");
  res.send("pong");
});

app.get("/hello", (_req, res) => {
  res.send("Hello Full Stack");
});

app.get("/bmi", (req, res) => {
  if (!req.query.height || !req.query.weight) {
    return res.status(400).json({ error: "malformatted parameters" });
  }

  if (isNaN(Number(req.query.height)) || isNaN(Number(req.query.weight))) {
    return res
      .status(400)
      .json({ error: "Non Numbers Provided for Height/weight" });
  }

  const height: number = Number(req.query.height);
  const weight: number = Number(req.query.weight);

  const bmi: string = calculateBmi({ height, weight });

  return res.status(200).json({
    height,
    weight,
    bmi,
  });
});

app.post("/calculate", (req, res) => {
  console.log(req.body);
  // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
  const { value1, value2, operator } = req.body;

  if (!value1 || !value2 || !operator || typeof operator !== "string") {
    return res.status(400).json({ error: "Parameters Missing" });
  }

  if (isNaN(Number(value1))) {
    return res.status(400).json({ error: "Value 1 Is not a Number" });
  }
  if (isNaN(Number(value1))) {
    return res.status(400).json({ error: "Value 2 Is not a Number" });
  }
  if (!["*", "/", "+"].includes(operator)) {
    return res.status(400).json({ error: "Invalid Operator" });
  }

  const result = calculator(
    Number(value1),
    Number(value2),
    operator as Operation,
  );

  return res.status(200).json({ result });
});

app.post("/exercise", (req, res) => {
  // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
  const { dailyExercises, target } = req.body;

  const dailyTarget: number = Number(target);

  if (!dailyTarget || !dailyExercises) {
    return res.status(400).json({ error: "Parameters Missing" });
  }

  if (isNaN(dailyTarget)) {
    return res
      .status(400)
      .json({ error: "Exercise Target Provided Is not a Number" });
  }
  if (!Array.isArray(dailyExercises) || !dailyExercises.length) {
    return res
      .status(400)
      .json({ error: "Daily Exercise Hours cannot be empty" });
  }
  const dailyHrs: number[] = dailyExercises.map((hrs: string | number) =>
    Number(hrs),
  );

  for (const hrs of dailyHrs) {
    if (isNaN(hrs)) {
      return res
        .status(400)
        .json({ error: "Daily Exercise Array contains Non Numbers" });
    }
  }

  const result = calculateExercises(dailyTarget, dailyHrs);

  return res.status(200).json(result);
});

const PORT = 3003;

app.listen(PORT, () => {
  console.log(`Server Listening on Port ${PORT}`);
});
