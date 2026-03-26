const express = require("express")
const app = express();
// console.log(app);

port = 3000;

app.listen(port, ()=>{
    console.log(`app listening on port ${port}`);
})

// app.use((req,res)=>{
//     // console.log(req);
//     console.log("request received");
//     res.send({
//         name : "apple",
//         color : "red"
//     });
    
// })

app.get('/',(req,res)=>{
    res.send("you contacted root path");
});

app.get("/apple",(req,res)=>{
    res.send("you contacted apple path");
});

app.get('/orange',(req,res)=>{
    res.send("yoou contacted orange path");
});

app.get(/.*/,(req,res)=>{
    res.send("yoou contacted wrong path");
});

app.post('/yomo',(req,res)=>{
    res.send("you are send a post request")
})