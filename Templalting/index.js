const express = require("express");
const app = express();

const path = require('path');

port = 3000;

app.listen(port,()=>{
    console.log(`app is listning on ${port}`)
})

app.set("view engine","ejs");

app.set('views',path.join(__dirname,"/views"));
console.log(path)


app.get('/',(req,res)=>{
    res.render("home.ejs")
});

app.get('/help',(req,res)=>{
    res.send("<h2>Tell me what kind of help which i helps you </h2>");
});