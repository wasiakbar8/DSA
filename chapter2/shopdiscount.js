let amount = Number(prompt("Enter the amount:"))
if(amount>0 && amount <=5000){
    console.log("you have to pay :",amount + "Rs")
}
else if (amount>5000 && amount<=7000){
    console.log("you have to pay :",Math.floor(amount-(5*amount)/100)  + "Rs")
}
else if (amount>7000 && amount<=9000){
    console.log("you have to pay :",Math.floor(amount-(10*amount)/100)  + "Rs")
}
else if (amount>9000 ){
    console.log("you have to pay :",Math.floor(amount-(20*amount)/100)  + "Rs")
}
else {
    console.log("enter a valid number")
}