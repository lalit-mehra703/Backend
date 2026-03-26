const express = require("express")
const app = express();
// console.log(app);

port = 3000;

app.listen(port, ()=>{
    console.log(`app listening on port ${port}`);
})

app.use((req,res)=>{
    // console.log(req);
    console.log("request received");
    res.send({
        name : "apple",
        color : "red"
    });
    
})