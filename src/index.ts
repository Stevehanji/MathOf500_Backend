import express, { Request, Response } from 'express';
var cors = require("cors");
import {Range} from "./MathProcess/MathType"; 
import GenerationExpressionMath from './MathProcess/GenerationExpressionMath';
import equationSystem from './MathProcess/equationSystem';

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(cors());

app.post("/CreateTopic", (req : Request, res : Response) => {
    let level : number = req.body.NewLevel;
    if (Range(1,130,level)) res.send(GenerationExpressionMath(level));
    else res.send(equationSystem(level));
});

app.listen(PORT, () => {
    console.log(`Server is running at port: ${PORT}`);
})