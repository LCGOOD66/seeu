const hour = 10;
let status = "";

console.log("status");
if (hour >=11 && hour < 21){
    status = "營業中";
} else  if (hour <10) {
    status = "尚未營業";
} else {
    status = "休息中";
}
 
console.log(status);//印出：營業中

let value = "早上"；
switch (value) {
    case "早上":
        console.log("Good morning");
        break;
    case "中午":
        console.log("Good afternoon");
        break;
    case "晚上":
        console.log("Good evening");
        break;
    default:
        console.log("Good night");
}
