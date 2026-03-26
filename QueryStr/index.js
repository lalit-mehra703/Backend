const express = require('express');
const app = express();

let port = 3000;

app.listen(port,()=>{
    console.log(`app is listing in ${port}`)
})

// app.get('/search',(req,res)=>{
//     console.log(req.query);
//     res.send('no result')
// })

app.get('/search',(req,res)=>{
    let {q,sex} = req.query;
    res.send(`Search result for query: ${q} and ${sex}`)
})