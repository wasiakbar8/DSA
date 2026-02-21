let num = Number(prompt("enter the number to find factorial"));
let fact =1;
if(isNaN(num)){
    console.log("enter a valid number")
}
else{
    for(let i=1; i<=num;i++){
        fact =fact*i;
    }
    console.log(fact)
}