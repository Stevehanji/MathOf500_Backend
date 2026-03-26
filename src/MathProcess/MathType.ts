import Decimal from "decimal.js";

interface SumAndOpration {
    Sum : Decimal,
    Opration : number;
}

interface CS {
    NumberOfOperations : number,
    MaxNumber : number,
    OperationType : number,
    ChangeOperation : {
        AddSubtract : boolean, 
        MulDivide : boolean, 
        All : boolean
    },
    isNegativeNumber : boolean,
    isDivisible : boolean,
    Pow : boolean,
    Fibonacci : boolean
}

interface ReturnMathForm {
    result : string,
    Topic : string
}

function Range(left : number, right : number, val : number) : boolean {
    if (left <= val && val <= right) return true;
    return false;
}

function RandomRange(Right : number, isNegative : boolean) : number {
    let num : number = Math.floor(Math.random() * Right) + 1;
    if (isNegative) {
        let isNumNegative = Math.floor(Math.random() * 2);
        num *= isNumNegative ? -1 : 1;
    }
    return num;
}

export {
    SumAndOpration,
    CS,
    ReturnMathForm,
    Range,
    RandomRange
}