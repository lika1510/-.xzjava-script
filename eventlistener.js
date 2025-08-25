/**
 eventListener = Listen for specific events
 to create interactive web pages
 event: click, mouesout, mouseover, input,ect...
 .addEventListener(event,callback)
 */

 const Box = document.getElementById("myBox");
const Button = document.getElementById("myButton");

Button.addEventListener("mouseover",()=>{
    Box.style.backgroundColor = "pink";
    Box.textContent  = "Hello";
    Box.style.color = "black";
    Button.style.backgroundColor = "black"
    Button.style.color = "white";
    });

    Button.addEventListener("click",()=>{
        Box.style.backgroundColor = "red";
        Box.textContent = "Learn javascript";
        Box.style.color = "black"
        Box.style.fontFamily = "monoscape"
        Box.style.fontSize = "23px"
    });
    Button.addEventListener("mouseout",()=>{
        Box.style.backgroundColor = "aliceblue";
        Box.textContent  = "Thank you❤️";
        Box.style.color = "black";
        Box.style.fontSize = "25px";
        });