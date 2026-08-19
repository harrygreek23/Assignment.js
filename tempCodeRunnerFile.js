let finum = 5;
let senum = 6;
let addition = "+";
let subtraction = "-";
let multipliction = "*";
let division = "/";
let modulus = "%";
let choice = "null";

switch(choice){
    case "+":
        result=(numFirst+numSecond);
        break;
    case "-":
       result=(numFirst-numSecond);
        break;   
    case "*":
       result=(numFirst*numSecond);
        break;
    case "/":
        result=(numFirst/numSecond);
        break; 
    case "%":
        result=(numFirst%numSecond);
        break;
    default:
      console.log("invalid operator");            
}
  console.log("Result =", result);