const express = require('express');
const app = express();

const port = 8080;

const  checkToken = (req,res,next)=>{
    let {token} = req.query;
    if(token === "giveaccess"){
        next();
    }
    throw new Error("Access Denied");
};

app.get('/api',checkToken,(req,res)=>{
    res.send('data');
})

app.listen(port,()=>{
    console.log(`app is lisiting on port ${port}`)
})