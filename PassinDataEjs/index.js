const express = require('express');
const app = express();
const path = require('path');

let port = 3000;

app.set('views engine','ejs');

app.set('views',path.join(__dirname,"/views"));

app.listen(port,()=>{
    console.log(`app is listining on ${port}`)
})

app.get('/',(req,res)=>{
    res.render('home.ejs');
})

app.get('/rolldice',(req,res)=>{
    let rollDice = Math.floor(Math.random()*6)+1 ;
    res.render('rolldice.ejs',{rollDice});
})

app.get('/instagram.com/:username',(req,res)=>{
    let {username} = req.params;
    res.render('instagram.ejs',{username});
})