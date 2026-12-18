class parent{
    age=45
    property=100000

    thoughts(){
        console.log("Mindset is old");
    }
    hobbies(){
        console.log("Go to temple");
    }
    culture(){
        console.log("Stick to culture");
    }
}

class child extends parent{
    thoughts(){
         console.log("Mindset is new");
    }

}

let p=new parent();
console.log(p.age,
    p.property,
    p.culture()
);

let c= new child();
console.log(c.age);
console.log(c.property);
console.log(c.thoughts());
console.log(c.hobbies);
console.log(c.culture);
