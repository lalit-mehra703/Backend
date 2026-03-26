const express = require('express');
const app = express();

const port = 3000;


app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.listen(port,()=>{
    console.log(`app is listing on ${port}`)
})

app.get('/register',(req,res)=>{
    let {user} = req.query;
    console.log(user);
    res.send('Successfully get');
})

app.post('/register',(req,res)=>{
    let {user} = req.body;
    console.log(user);
    console.log(req.body);
    res.send('successfully post')
})