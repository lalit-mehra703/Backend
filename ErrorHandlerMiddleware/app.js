const express = require('express');
const app = express();
const ExpressError = require('./ExpressError')

const port = 8080;

const checkToken = (req,res,next)=>{
    let {token}= req.query;
    if(token === 'giveaccess'){
        next();
    }
    throw new ExpressError(401,'ACCESS DENIED')
}

app.get('/api',checkToken,(req,res)=>{
    res.send('data')
})

app.use((err,req,res,next)=>{
    res.send(err);
});

app.listen(port,()=>{
    console.log(`app is lisiting on port ${port}`)
})