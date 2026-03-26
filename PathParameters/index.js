const express = require('express')
const app = express();

let port = 3000;

app.listen(port,()=>{
    console.log(`app is listining on ${port}`)
})

app.get("/:username/:id",(req,res)=>{
    console.log(req.params);
    let {username,id} = req.params;
    let htmlStr = `<h1>Welcome to the page of @ ${username} <h1>`;
    res.send(htmlStr);
});