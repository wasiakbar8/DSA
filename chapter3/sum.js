let num = Number(prompt("enter the number"));
let sum = 0;
if(isNaN(num)){
    console.log("please enter a number")
}
else{
for(let i = 1; i<=num; i++){
console.log(i);
sum = sum+i
}
console.log("sumof numbers is :", sum)}