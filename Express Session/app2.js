const express = require('express');
const app = express();
const session = require('express-session');

app.use(session({
    secret:"mysupersecretstring",
    resave : false,
    saveUninitialized:true,
}));

app.get('/reqcount',(req,res)=>{
    // console.log(req.session);
    if(req.session.count){
        req.session.count++;
    }else{
        req.session.count = 1;
    }
    console.log(req.session);
    res.send(`You sent a request ${req.session.count} time`);
})

app.listen(3000,()=>{
    console.log('app is lisiting on port 3000');
})


