//Using below function the existing array will get changes her we are not creating the new array

//Push -Add the eleemt in the last

let num=[1,2,3,4,5,6];

console.log(num);
console.log(num.length);

num.push(7);

console.log(num);

//Pop-Remve the element from last
num.pop(7)
console.log(num);

//unshift->add begining of the array

num.unshift(0)
console.log(num);

//shift-remove the  1st element
num.shift(0);
console.log(num);

//splice()-add,remove,replace

// num.splice(6,0,7);//To not delete anything and just add 7 Number
// console.log(num);

num.splice(2,1,8)
console.log(num);

num.splice(2,1,10);
console.log(num);

// Meaning-> Splice(2,1,10)->2 means 2nd index, 1 means ->after 2 inedx immediatley selete 1 eleemnt
//and add 10 element their

//Meaning->Splic(2,2,10)->2 means 2nd index, 2 means->after 2index delete 2 numbers and add 10 element immediatley

