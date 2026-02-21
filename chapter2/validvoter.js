let age = Number(prompt("Enter your age"));
if(age>=18 && age<=60){
    console.log("you are eligilble for Vote Casting",age)
}
else if(age>=60){
    console.log("you are over age for vote casting",age)
}
else if(age<18){
    console.log("you are under age for vote casting",age)
}
else if (age=String){
    console.log("Enter a valid age in numbers")
}