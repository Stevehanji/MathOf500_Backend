import * as MathType from "./MathType";
import Decimal from "decimal.js";

Decimal.set({precision:100});

function CreateNumber(n : number, left : number, OperationType : number, ChangeOperation : any) : {LN : Decimal[], LO : number[]} {
    const ListNumber : Decimal[] = [];
    const ListOpeartion : number[] = [];
    for (let i = 1; i <= n; i++) {
        ListNumber.push(new Decimal((Math.floor(Math.random() * left) + 1).toString()));
        if (i != n) {
            let SignCaculator : number = OperationType;
            if (ChangeOperation.AddSubtract) {
                SignCaculator = Math.floor(Math.random() * 2) + 1;
            } else if (ChangeOperation.MulDivide) {
                SignCaculator = Math.floor(Math.random() * 2) + 3;
            } else if (ChangeOperation.All) {
                SignCaculator = Math.floor(Math.random() * 4) + 1;
            }

            ListOpeartion.push(SignCaculator);
        }
    }

    return {LN : ListNumber, LO : ListOpeartion};
}

function ConcatString(str : string, 
    TypeOperation : number) : string {

    switch (TypeOperation) {
        case 1 : {
            str += " + ";
            break;
        } case 2 : {
            str += " - ";
            break;
        } case 3 : {
            str += " * ";
            break;
        } case 4 : {
            str += " / ";
            break;
        }
    }

    
    return str;
}

function CalculatorNumber(a : Decimal, b : Decimal, Operation : number) : Decimal {
    switch (Operation) {
        case 1: {
            a = a.plus(b);
            break;
        }

        case 2 : {
            a = a.minus(b);
            break;
        }

        case 3 : {
            a = a.mul(b);
            break;
        }

        case 4 : {
            a = a.div(b);
            break;
        }
    }
    return a;
}

function CalculationForm(CalculationSpec : MathType.CS) : MathType.ReturnMathForm {
    const LNAO : {LN : Decimal[], LO : number[]} = CreateNumber(CalculationSpec.NumberOfOperations, 
        CalculationSpec.MaxNumber, CalculationSpec.OperationType, CalculationSpec.ChangeOperation);
    let ListNumber : Decimal[] = LNAO.LN;
    let ListOperation : number[] = LNAO.LO;
    if (!CalculationSpec.isNegativeNumber) ListNumber.sort((a, b) => b.comparedTo(a));
    let TopicString : string = "";
    let EndResult : Decimal = new Decimal("0");
    let stack : MathType.SumAndOpration[] = [];
    for (let i = 0; i < CalculationSpec.NumberOfOperations; i++) {
        let MulCalculator : Decimal = ListNumber[i];
        let sign = ListOperation[i];
        while (sign == 3 || sign == 4) {
            TopicString += `${ListNumber[i].toFixed()}`;
            TopicString = ConcatString(TopicString, sign);
            ++i;
            MulCalculator = CalculatorNumber(MulCalculator, 
                ListNumber[i], sign);
            
            console.log(MulCalculator.toFixed());
            sign = ListOperation[i];
        }

        TopicString += `${ListNumber[i]}`;
        if (stack.length == 1) {
            EndResult = CalculatorNumber(stack[stack.length - 1].Sum, 
                MulCalculator, stack[stack.length - 1].Opration);
            stack.pop();
            stack.push({Sum : EndResult, Opration : sign});   
        }
        else {
            EndResult = MulCalculator;
            stack.push({Sum : EndResult, Opration : sign});
        }

        if (i != CalculationSpec.NumberOfOperations - 1) 
            TopicString = ConcatString(TopicString,stack[stack.length - 1].Opration);
    }

    return {result : EndResult.toDecimalPlaces(2).toFixed(), Topic : TopicString};
}

function GenerationExpressionMath(Level : number) : MathType.ReturnMathForm {
    let CalculationSpec : MathType.CS = {
        NumberOfOperations :  2,
        MaxNumber : 10,
        OperationType : 1,
        ChangeOperation : {
                AddSubtract : false,
                MulDivide : false,
                All : false
        },
        isNegativeNumber : true,
        isDivisible : false,
        Pow : false,
        Fibonacci : false
    }

    // Other
    if (MathType.Range(71,75, Level)) CalculationSpec.isDivisible = true;
    if (MathType.Range(21,30, Level)) CalculationSpec.isNegativeNumber = false;
    if (MathType.Range(100,500,Level)) CalculationSpec.Pow = true;
    if (MathType.Range(261,500,Level)) CalculationSpec.Fibonacci = true;

    // Subtract
    if (Level > 70) CalculationSpec.OperationType = 4;
    else if (MathType.Range(21,60,Level)) CalculationSpec.OperationType = 2;
    else if (MathType.Range(61,70,Level)) CalculationSpec.OperationType = 3;

    // Change
    if (MathType.Range(91,500,Level)) CalculationSpec.ChangeOperation.All = true;
    else if (MathType.Range(40,60,Level)) CalculationSpec.ChangeOperation.AddSubtract = true;
    else if (MathType.Range(81,90,Level)) CalculationSpec.ChangeOperation.MulDivide = true;
    
    // Max Number
    if (MathType.Range(91,500,Level)) CalculationSpec.MaxNumber = 1e15;
    else if (MathType.Range(6,10,Level) || 
    MathType.Range(21,25, Level) || 
    MathType.Range(31,35,Level) || 
    MathType.Range(36,40,Level)) CalculationSpec.MaxNumber = 20;
    else if (
        MathType.Range(10,20, Level) || 
        MathType.Range(26,30, Level) || 
        MathType.Range(40,45,Level) || 
        MathType.Range(76,80,Level)) CalculationSpec.MaxNumber = 100;
    else if (MathType.Range(45,60, Level)) CalculationSpec.MaxNumber = 1000;
    else if (MathType.Range(81, 90, Level)) CalculationSpec.MaxNumber = 10000;

    // Number Of Operation
    if (MathType.Range(91,500, Level)) CalculationSpec.NumberOfOperations = Math.floor(Math.random() * 30) + 1;
    else if (MathType.Range(16,20,Level) || MathType.Range(36,45,Level) || MathType.Range(81,90,Level)) CalculationSpec.NumberOfOperations = 3;
    else if (MathType.Range(45,60, Level)) CalculationSpec.NumberOfOperations = Math.floor(Math.random() * 20) + 2;

    
    return CalculationForm(CalculationSpec);
}

export default GenerationExpressionMath;