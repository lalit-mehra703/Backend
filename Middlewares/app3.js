const express = require('express');
const app = express();

const port = 8080;

app.use((req,res,next)=>{
    req.time = new Date(Date.now()).toString();
    console.log(req.method,req.hostname,req.path,req.time)
    next()
})

app.get('/',(req,res)=>{
    res.send('i am root page');
})

app.get('/random',(req,res)=>{
    res.send('i am random page')
})

app.listen(port,()=>{
    console.log(`app is lisiting on port ${port}`)
})