let amount = Number(prompt("enter the amount:"));
if(amount>=1000){
    console.log("1000 ke note honge"+ Math.floor(amount/1000))
    amount= amount%1000
}
if(amount>=500 && amount<1000){
    console.log("500 ke note honge"+ Math.floor(amount/500))
    amount= amount%500
}
if(amount>=100 && amount<500){
    console.log("100 ke note honge"+ Math.floor(amount/100))
    amount= amount%100
}
if(amount>=50 && amount<100){
    console.log("50 ke note honge"+ Math.floor(amount/50))
    amount= amount%50
}
amount+=amount