let s="12";

const a=Number(s);
if (a%2==0){
    console.log("Even");
}
else{
    console.log("Odd");
}

let day=5;
let result;
switch (day) {
    case 1:
    case 2:
    case 3:
    case 4:
    case 5:
        result="its a weekday";
        break;
    case 6:
    case 7:
        result="its the weekend";
        break;
    default:
        result="invalid day"
}
console.log(result)