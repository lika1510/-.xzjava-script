var a =[1,2,3,4,5,6]
//for each loop
a.forEach(function (val) {
    console.log(val+2)
});
//for each loop only works on array
var b =[1,2,3,4,5,]

b.forEach(function (val) {
    console.log(val*2,)
});
//objects
var likhitha = {
    name:"likhitha",
    age:25,
    occupation:'teacher',
    salary:200000

};
var b = {...likhitha};//>this is used to get all the details or data in string form
//or
likhitha.age = 25;
likhitha.occupation = 'teacher';
console.log(likhitha.age);
console.log(likhitha.occupation);
//for-in highlights all the key words present in an object
for (var key in likhitha) {
   console.log(likhitha[key])//>this gives the details of the object
   console.log(key+" "+likhitha[key])//>this gives the main keywords of object and details at the same time since the plus symbol is used
}



