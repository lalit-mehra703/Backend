const express = require('express');
const app = express();
const path = require('path');
const { v4: uuidv4 } = require('uuid');
const methodOverride = require('method-override');
app.use(methodOverride('_method'))

port = 3000;

app.use(express.urlencoded({extended:true}));

app.set('view engine','ejs');
app.set('views',path.join(__dirname,'views'));

app.use(express.static(path.join(__dirname,"public")));

let posts = [
    {
        id : uuidv4(), // ⇨ '1b9d6bcd-bbfd-4b2d-9b5d-ab8dfbbd4bed',
        username : 'apnacollege',
        content : 'I love coding'
    },
    {
        id : uuidv4(),
        username :'Lucky Mehra',
        content : 'Hard work is important to achive success'
    },
    {
        id : uuidv4(),
        username : 'Deepu',
        content : 'I got selected for my 1st internship!'
    }
]

app.get('/posts',(req,res)=>{
    res.render('index.ejs',{posts})
})

app.get('/posts/new',(req,res)=>{
    res.render('new.ejs');
})

app.post('/posts',(req,res)=>{
    let {username,content} = req.body;
    let id = uuidv4();
    posts.push({id,username,content})
    res.redirect('/posts')
})

app.get('/posts/:id',(req,res)=>{
    let {id} = req.params;
    let post = posts.find((p)=>id === p.id);
    res.render('show.ejs',{post})
})

app.patch('/posts/:id',(req,res)=>{
    let {id} = req.params;
    // console.log(id);
    let newcontent = req.body.content;
    let post = posts.find((p)=>id === p.id);
    post.content = newcontent;
    console.log(post);
    res.redirect('/posts')
})

app.get("/posts/:id/edit",(req,res)=>{
    let {id} = req.params;
    let post = posts.find((p)=>id === p.id);
    res.render('edit.ejs',{post})
})

app.delete('/posts/:id',(req,res)=>{
    let {id} = req.params;
    let post = posts.find((p)=>id === p.id);
    posts = posts.filter((p)=> id !== p.id);
    res.redirect('/posts')
})

app.listen(port,()=>{
    console.log(`app listing on port ${port}`)
})
