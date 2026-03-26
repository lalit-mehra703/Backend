const express = require('express');
const app = express();
const session = require('express-session');

app.use(session({
    secret:"mysupersecretstring"
}));

app.get('/test',(req,res)=>{
    console.log(req.session)
    res.send('test succesfull');
})

app.listen(3000,()=>{
    console.log('app is lisiting on port 3000');
})