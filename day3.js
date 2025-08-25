//how to break a loop by using one more condition
//for loop
for(var i=0 ; i<100; i++){
    if(i==50)break
    console.log('date pr chalega')
}
//functions in javascript
/* when u want to run 
code in future*///functions are used to
//to reuse the code
//to run different data in another code
//how to create a function
function add(){
    let a = 5;
    let b = 10;
    let sum = a+b;
    console.log(sum);
}
for(var i = 0; i<5 ; i++){
    console.log(i);
}

add();
add();
add();
function add(a1,a2){
    let sum = a1+a2;
    return sum;
}
add();
add();
let sum=add(20,30);
console.log(sum);
//what is truthy and falsy in javascript //tomorrow assignment 
//types of functions
//1.traditional funtions
//2.anonymous funtions
//3.arrow function
//traditional function
function add( a,b ){
    return a+b;
}
//anonymous function
let ad = function(a,b) {
    return a+b;
}
//arrow function
let bd = (a,b) => {
    return a+b;
}





