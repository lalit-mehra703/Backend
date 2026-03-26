const express = require('express');
const app = express();
const cookieParser = require('cookie-parser');

let port = 3000;

app.use(cookieParser());

app.get('/',(req,res)=>{
    console.log(req.cookies);
    res.send('Hi, i am root.')
})

app.get('/getcook',(req,res)=>{
    res.cookie("greet" , "Good");
    res.cookie('madeIn',"China");
    res.cookie('name','lucky');
    res.send('send you some cookies');
})

app.get('/greetme',(req,res)=>{
    let {name} = req.cookies;
    res.send(`Hi, Good morning ${name}`);
})


app.listen(port,()=>{
    console.log(`app is listing on port ${port}`)
})