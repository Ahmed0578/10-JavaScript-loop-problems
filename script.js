// // P1: Print all even numbers from 1 to 10.  


// // --------------------------------------------------

// let even = 1;
// for (let i = 0; i < 6; i++) {
//     console.log(i*2);
    
// }


// // ----------------------------------------------------------


// // P2: Print the multiplication table of Prompted value, this value will be taken by prompt (up to 10 times).  


// // ------------------------------------------------------------------


// let table = prompt("Enter table");

// for (let i = 1; i < 11; i++) {
//     console.log(table + " x " + i + " = " + (table*i));
    
// }


// // ----------------------------------------------------------------------


// // P3: Find and print the sum of numbers from value a to value b , these values will be taken by prompt.


// // ----------------------------------------------------------------------


// let num1 = Number(prompt("Enter first number"));
// let num2 = Number(prompt("Enter second number"));
// for (let i = 0; i < 1;  i++) {
// alert(num1 + num2);    
// }


// // ----------------------------------------------------------------------


// // P4: Print numbers from 10 down to 1.   

// // ---------------------------------------------------------------


// let num = 1;
// for (let i = 10; i >= 1;  i--) {
//     console.log(i);
// }


// // ------------------------------------------------------------

// // P5: Print the square of prompted number.


// // -----------------------------------------------

// let num = Number(prompt("Enter number"));
// for (let i = 0; i < 1; i++) {
//     console.log(num*num);
// }


// // ---------------------------------------------

// // P6: Count and print how many even and odd numbers exist between Prompted value 1 and Prompted value 2.    

// // -------------------------------------------------------------------


// let num1 = Number(prompt("Enter first number"));
// let num2 = Number(prompt("Enter second number"));
// let Even = 0;
// let Odd = 0;
// let eventotal = " ";
// let oddtotal = " ";

// for (let i = num1; i <= num2 ; i++) {
//     if (i % 2 === 0) {
//         Even++;
//         eventotal += i + " ";
//     }else{
//         Odd++;
//        eventotal += i + " ";

//     }
// }

// alert("Even Number count : " + Even);
// alert("Odd Number Count : " + Odd);
// alert("Total Even Number is : " + eventotal);
// alert("Total odd Number is : " + oddtotal);



// // --------------------------------------------------------

// // P7: Calculate the factorial of a prompted number.  

// // ---------------------------------------------------------

// let num = Number(prompt("Enter number"));
// let fact = 1;
// for (let i = 1; i <= num; i++) {
//        fact = fact * i;
// }
// console.log("Factorial of :  " + num +  "is :" + fact);


// // -------------------------------------------------------

// // P8: Print a triangle of stars using loops.  


// // -------------------------------------------------------


// for ( i = 1; i <= 5; i++) {
//     for ( k = 5; k>i;  k--) {
//         document.writeln("&nbsp;");
//     }
//     for ( j = 1; j<= ((2*i)-1); j++) {
//         document.writeln("*");
//     }
//  document.writeln("<br>");
// }

// // --------------------------------------------------------


// // P9: Print all prime numbers between prompted value 1 and prompted value 2  


// // ---------------------------------------------------------------------



// // sir getting issues and i cant make it 

// // ------------------------------------------------------



// // P10: Print all Odd numbers from prompted value 1 to prompted value 2 .

// // ---------------------------------------------------------



// let num1 = Number(prompt("Enter number 1"));
// let num2 = Number(prompt("Enter number 2"));

// for (let i = num1; i <= num2; i++) {
//     if (i % 2  !== 0) {
//         console.log(i);

//     }
    
// }

// // ------------------------------------------------------