import { LargeNumberLike } from "crypto";
import * as MathType from "./MathType";
import Decimal from "decimal.js";
import CreateTopic from "../CreateTopic";

function oneUnknowEquation(step : number, NumberList : number[]) : MathType.ReturnMathForm {
    let Form : MathType.ReturnMathForm = {
        result : "-1",
        Topic : "-1"
    };
    if (step == 1) {
        let a = Math.floor(Math.random() * (NumberList[0])) + 1;
        let b = Math.floor(Math.random() * (NumberList[1])) + 1;
        let isNegativeA = Math.floor(Math.random() * 2);
        let isNegativeB = Math.floor(Math.random() * 2);
        a *= isNegativeA ? 1 : -1;
        b *= isNegativeB ? 1 : -1;

        let x = Math.floor(Math.random() * (Math.max(NumberList[0], NumberList[1]) + 1)) + 1;
        Form.result = x.toString();


        let A = a > 0 ? "" : "-";
        Form.Topic = `${Math.abs(a) == 1 ? A : a}x ${b < 0 ? "-" : "+"} ${b < 0 ? b * -1 : b} = ${a*x + b}`;
    } else {

    }

    return Form;
}

function nUnknowEquation( 
    NumberList : number[],
    numOfUnknow : number) : MathType.ReturnMathForm {
    let Form : MathType.ReturnMathForm = {
        result : "",
        Topic : ""
    };

    let character = ["x","y","z","a","b","c","d","e","f","g","h","i","j","k"];
    let solution : number[] = [];
    let MaximumOfSolution = 0;
    let endResult = 0;
    for (let i = 0; i < numOfUnknow; i++) {
        solution.push(MathType.RandomRange(NumberList[i], true));
        MaximumOfSolution = Math.max(MaximumOfSolution, NumberList[i]);
        endResult += solution[i];
    }
    Form.result = endResult.toString();

    for (let i = 0; i < numOfUnknow; i++) {
        let result = 0;
        let sign : string = "";
        for (let j = 0; j < numOfUnknow; j++) {
            let numberAB_ = MathType.RandomRange(MaximumOfSolution, true);
            result += (solution[j] * numberAB_);
            if (j != 0) {
                sign = numberAB_ > 0 ? " + " : " - ";
                numberAB_ *= numberAB_ > 0 ? 1 : -1;
                Form.Topic += sign;
            }

            let numberABString = numberAB_ > 0 ? "" : "-1";
            Form.Topic += `${Math.abs(numberAB_) == 1 ? numberABString : numberAB_}${character[j]}`
        }
        Form.Topic += ` = ${result}\n`;
    }
    console.log(Form.result);
    return Form;
}

export default function equationSystem(Level : number) : MathType.ReturnMathForm {
    let step : number = 1;
    let NumberList : number[] = [1,10];

    if (MathType.Range(136,140,Level) || MathType.Range(156,160,Level)) NumberList = [10,10];
    else if (MathType.Range(141,150,Level) || MathType.Range(161,170,Level)) NumberList = [1000,1000];
    
    if (MathType.Range(131,150,Level) || MathType.Range(201,230,Level)) 
        return oneUnknowEquation(step, NumberList);
    
    return nUnknowEquation(NumberList, 2);
}