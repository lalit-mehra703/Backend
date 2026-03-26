const express = require("express");
const app = express();
const  instaData = require("./data.json");
const path = require('path')


const port = 3000;


app.listen(port,()=>{
    console.log(`app is listin on ${port}` );
})

// app.use(express.static("public"));

app.set('view engine','ejs');
app.set('views',path.join(__dirname,'/views'));
app.use(express.static('public/CSS'));
app.use(express.static(path.join(__dirname,"/public/js")))

app.get('/instagram/:username',(req,res)=>{
    console.log(req.params);
    let {username}= req.params;
    let data = instaData[username];
    // console.log(data)
    if(data){
        res.render('instagram.ejs',{data})
    }else{
        res.render('error.ejs',{username})
    }
})

