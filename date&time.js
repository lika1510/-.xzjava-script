/*var DT = new Date();
var now = DT.getTime();
var day = DT.getDay();

var newdate = DT.setDate(35);


var data = DT.toLocaleString();

console.log(data);
console.log(data);*/

//pillars of DOM
//1.ELEMENTS :change or modify
//2.CSS :change or modify
//EVENT LISTENER:process of giving details of a sselected data.
//adding an element
const b = document.createElement("p");
const input = document.createTextNode("this para is created by js");

b.appendChild(input);

const element = document.querySelector(h1);
element.appendChild(b);//>anni mooskoni hostel poyi practice chey
//modifying an element
var a = document.querySelector("h1");
console.log(a);
a.innerHTML = ' badal gaya'

a.style.backgroundColor = "black";
a.style.color = "yellow";
//event listening
var a = document.querySelector("h1");

a.addEventListener('click',function(){
    console.log("badhai hon click ho gya");
    a.innerHTML = "lelelelelele"
    a.style.backgroundcolor = 'black';
    a.style.color = 'pink';
});






