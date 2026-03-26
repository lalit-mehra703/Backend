const express = require('express');
const app = express();


const port = 8080;

app.use((req,res)=>{
    console.log('Hi, i am a middleware')
    res.send('middleware finished')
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