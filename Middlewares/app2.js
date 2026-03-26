const express = require('express');
const app = express();


const port = 8080;

app.use((req,res,next)=>{
    console.log('Hi, i am 1st middleware')
    next();
})

app.use((req,res,next)=>{
    console.log('Hi, i am 2nd middleware')
    next();
})


app.get('/',(req,res)=>{
    res.send('Hi,I am a root');
})

app.get('/random',(req,res)=>{
    res.send('HI, i am a random page')
})

app.listen(port,()=>{
    console.log(`app is listing on port ${port}`)
})