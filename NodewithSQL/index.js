const {faker} = require('@faker-js/faker');
// console.log(faker);

const mysql = require('mysql2');
// console.log(mysql);

const connection = mysql.createConnection({
  host : "localhost",
  user:'root',
  database : 'delta_app',
  password : '1029384756Aa@'
});


// console.log([users]);
// console.log([users][0][0]);
// console.log([users])[1];

let q = "INSERT INTO user(id,username,email,password) VALUES ?";
// let user = ["123a","abcd_user","lovely@hmail.com","avvd"];
let users  = [
  ["123","djfhsjf","dsjdfs@gmai.ls","abc"],
  ["1234","dsfdjfh","dshj@gmail.s","sdjhs"]
];
try{
  connection.query(q,[users],(err,result)=>{
    if(err)throw err;
    console.log(result);
    // console.log(result.length);
  })
}catch{
  console.log(err);
}

connection.end();
// console.log(connection);
let getRandomUser = ()=> {
  return {
    userId: faker.string.uuid(),
    username: faker.internet.username(),
    email: faker.internet.email(),
    password: faker.internet.password(),
  };
}

// console.log(getRandomUser());