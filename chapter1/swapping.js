let a = 10;
let b= 20;
 let c = a;
 a = b;
 b=c;
 console.log("value of a is.."+a +"-----value of b is.."+ b) 
// thi is  a swapping through using extra variable 

//Second Method.
// this is destructering value
 let d = 100;
 let e = 150;
 [d,e]=[e,d]
 console.log(d,e)
