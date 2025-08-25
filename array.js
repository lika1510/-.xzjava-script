//arrays to store multiple data in one container
//single dimensional array
var arr = [1,2,3,4,5,6,7,8]
//push:adds number at last index
arr.push(9);
//pop:remove the last element from index
arr.pop();
//shift:remove the element from first index
arr.shift();
//unshift:add the element at first index
arr.unshift(4);
//splice removes  the element at specific index
arr.splice(1,2);
//multidemnsional array
var m_arr =[
    [1,2,3],
    [4,5,6],
    [7,8,9]
]
//reference
var likhitha = [10,20,30];
//var mahi = likhitha;
var mahi = [...likhitha];//this gives the unchanged value of the given array
mahi.pop();
//array[]and inside value is the number of eement and it helps us to explore the data of particular



