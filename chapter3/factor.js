let n = Number(prompt("enter a number to find its factors"))
if (isNaN(n)){
    console.log("not a number")
}
else{
    for(let i =1 ;i<=n; i++){
        if(n%i===0){
            console.log(i)
        }
    }
}