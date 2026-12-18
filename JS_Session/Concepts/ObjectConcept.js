let user={
    name :"Dipali",
    age :20,
    Address:{
        Location:'Navi Mumbai'
    }

}
console.log(typeof(user));
console.log(user.name);
console.log(user.Address.Location);


let JSONData=JSON.stringify(user);
console.log(JSONData);
let ParseData=console.log(JSON.parse(JSONData));
console.log(ParseData);

