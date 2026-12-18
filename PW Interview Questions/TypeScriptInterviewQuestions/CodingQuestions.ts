//1.ReverseString
let C="Sharu";
let Reverse=C.split('').reverse().join('');
console.log(Reverse);

//2.PalindromeCheck
function palindromeCheck(Name:string){

let ReverseString=Name.toLowerCase().split('').reverse().join('');
console.log(ReverseString);
if(Name===ReverseString){
    console.log("Given word is palindrome");
}
else{
    console.log("Given word is not palindrome");
}

}
palindromeCheck('madam');


//3.Find duplicate characters in a string

function duplicateCharacter(str:String)
{
    let duplicate:String[]=[];
    for(let e of str){
    if(str.indexOf(e)!==str.lastIndexOf(e) && !duplicate.includes(e) )
    {
        // !duplicate.includes(e))=This line will check duplicate char present in the array
        duplicate.push(e);
    }
    }
      return duplicate;
}
console.log(duplicateCharacter("Programming"));

//4.Count Occurance of each character

function countOccurance(str:String){
   let count=new Map<String,number>();
   for(let char of str){
    count.set(char,(count.get(char)||0)+1)
   }
   console.log(Object.fromEntries(count));
    //usage of fromEntries->Returns an object created by key-value entries for properties and methods
}
countOccurance("automation");

//5.Find Non-Repeated Character

// function NonRepeatedChar(Name:String):{
//     let count= new Map<String,number>()={};
//     for(let char of Name){
//    count[char]=count[char]||0_)+1;
//     }
//     for(let ch of Name){
//         if(count[ch]===1){
//             return ch;

//         }

//     } 

        
//     }
// }

//6.Reverse each word in a sentence

function ReverseEachWord(str:String){


    return str
    .split(' ')
    .map(word=>word.split('').reverse().join(''))    
    .join(' ');
}
console.log(ReverseEachWord("Hello World"));

//7.Find the number of vowels in a string

//8.Remove Duplicates

function RemoveDuplicates(str:String){

    return [...new Set(str)].join();
}
console.log(RemoveDuplicates("programming"));

// 9. Find the longest word in a sentence

function longestWord(str:String){
 return str.split('')
 .reduce((long,word)=>
    word.length>long.length ? word:long);
 //reduce() is used to iterate through an array and reduce its elements to a single result.
 //longest stores the longest word found so far.
// word represents the current word being checked.
}

console.log(longestWord("I LOVE PlAYWRIGHT SO MUCHHHHHHH"));

// B. Array-based coding questions
// 11. Find the largest number in an array

function MaxNumber(arr:number[]){
   let MaxNo= Math.max(...arr);
   return MaxNo;
   //a represents the first number being compared.
    // b represents the second number being compared.
    // b - a sorts numbers in descending order (largest to smallest).
    
}
console.log(MaxNumber([10,20,30,100,60]));


//12.Find minum number
function MinNumberFind(arr:number[]){

    let minNO=Math.min(...arr);
    return minNO;
}
console.log(MinNumberFind([30,40,100,110]));

//13.Check whether number is prime

function isPrime(num:number){
    if(num<=1) return false;

    for(let i=2;i<=Math.sqrt(num);i++){
        if(num%i==0){
            return false;
        }
    }
    return true;
}

console.log(isPrime(11));


let user={
    name:'Dipali',
    age:30,

    address:
    {
    pincode:23092
    }
}
console.log(user.address.pincode);

let FNAME="Dipali";
let LNAME="Dipali10";
let value1=100;
let value2="100";
console.log(typeof value2);
console.log(typeof value1);

// What is destructure

let Student={
    name1:'Sharayu',
    age:30
};

let{name1,age}=Student


console.log(Student.name1);