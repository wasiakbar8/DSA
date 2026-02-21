// area of rectangle 
let lenth = 5;
let width = 10;
let Area = lenth * width ;
let Perimeter = 2*(lenth + width);
 console.log("Area:",Area);
 console.log("Perimeter:",Perimeter)
 
 let areaTriangle = 1/2*(lenth * width);
 console.log("Area of Triangle :",areaTriangle);
 // now finding through heron formula
 //sqrt(s(s-a)(s-b)(s-c))
  
 let a = 10;
let b = 10;
let c = 10;
 let s = (a+b+c)/2
  let Areaaa = Math.sqrt(s*((s-a)*(s-b)*(s-c)))
console.log(Math.trunc(Areaaa))
// generate random otp of 4 digits
console.log("4 Digit Random otp id ");
 console.log(Math.floor((Math.random()*10000)))
 // finding circumference
  let Pi= Math.PI;
  let R = 4;
  let Circum = 2 * (Pi * R)
  console.log(Number (Circum.toFixed(2)))