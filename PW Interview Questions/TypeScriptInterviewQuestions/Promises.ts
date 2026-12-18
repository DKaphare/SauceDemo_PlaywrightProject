//Promise having 2 things->Resolve and reject 
//1st way where Promise crerated and storing in object
let PromiseConcept= new Promise((RES,REJ)=>{
    let n=1;

    if(n=1){
        RES("Number is 1");
    }
    else{
        REJ("number is not 1")
    }
})

PromiseConcept.then()
.catch()
.finally()

//2.Way-> creating function and then write return new Promise
function getNumber() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let flag = true;
            if (flag) {
                resolve(1000);
            }
            else {
                reject('some error');
            }
        }, );
    })
};

//Below is the approcah to make it short
function NumberCheck(num:number){
 return Promise.resolve("Number is");
}
NumberCheck(1).then(a=>console.log("Result is this"));

