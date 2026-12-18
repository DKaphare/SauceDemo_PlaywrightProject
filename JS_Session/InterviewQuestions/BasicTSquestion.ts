    //Reverse a string without using reverse()
    function reversedString(s:string){
    let reversed="";

    for(let i=s.length-1;i>=0;i--){
        reversed+= s[i];
    }
    return reversed;
    }

    console.log(reversedString("Hello"));

    // Check whether a string is a palindrome

            function palindromeCheck(s1:string){

            let reversed="";

            for(let i=s1.length-1;i>=0;i--){
                reversed+= s1[i];
            }
            return s1===reversed; //here checking str whole word is same as reversed one
            }

            console.log(palindromeCheck("madam"));

//Q3. Find duplicate characters in a string

   
function findDuplicateCharacters(str: string): string[] {

    const count: { [key: string]: number } = {};
    const duplicate:string[]=[];

    for(const char of str){
        count[char]=(count[char] || 0)+1;
    }
    for(const char in count){
        if(count[char]>=1){
            duplicate.push(char);
        }
    }
    return duplicate;
}
console.log(findDuplicateCharacters("Hello"));

//Q4. Find the first non-repeating character

   
function firstNonRepeating(str: string): string[] {

    const count: { [key: string]: number } = {};
    const duplicate:string[]=[];

    for(const char of str){
        count[char]=(count[char] || 0)+1;
    }
    for(const char in count){
        if(count[char]==1){
            duplicate.push(char);
        }
    }
    return duplicate;
}

console.log(findDuplicateCharacters("Hello"));

// Q5. Find the largest and smallest number in an array
    function findMaxAndMin(arr:number[]){

        let largest=arr[0];
        let smallest=arr[0];

        for(const num of arr){
            if(num>largest){
                largest=num;
            }
            else{
                smallest=num;
            }
        }
        return {largest,smallest};
    }
    console.log(findMaxAndMin([10,20,3,4,2,0,50]));

    // Q7. Remove duplicate elements from an array

    function removeDuplicates(){
const result=[...new Set([1,2,3,4,4,5])];
console.log(result);
    }

    removeDuplicates();