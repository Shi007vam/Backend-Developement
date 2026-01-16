
const express= require("express");
const app=express();
const path=require("path");
const port =3000;
const {v4:uuidv4}=require("uuid");
const methodOverride=require("method-override");
app.use(methodOverride("_method"))
app.use(express.urlencoded({extended:true}))
app.use(express.json());
app.use(express.static(path.join(__dirname,"public")));
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"))
app.get("/",(req,res)=>{
    res.send("<h1>Hello Shivam this root page </h1>")
})

let postArray = [
    {
        username: "apnacollege",
        content: "I love coding!",
        id:uuidv4()
    },
    {
        username: "shradhakhapra",
        content: "hard work is important to achieve success",
        id:uuidv4()
    },
    {
        username: "rahulkumar",
        content: "I got selected for my 1st internship!",
        id:uuidv4()
    },
];

app.get("/posts",(req,res)=>{
    res.render("allposts.ejs",{post:postArray})
})
app.get("/posts/new",(req,res)=>[
    res.render("new.ejs")
])
app.post("/posts",(req,res)=>{
    let {username,content}=req.body;
    console.log("new post ",username,content)
    let obj={username,content,id:uuidv4()};
    postArray.push(obj);
    res.redirect("/posts")
})
app.get("/posts/:id/edit",(req,res)=>{
    let {id}=req.params;
    let val=postArray.find(val=>val.id==id);
    res.render("edit.ejs",{val})
    
})
app.patch("/posts/:id",(req,res)=>{
    let {id}=req.params;
    let {username:newusername,content:newcontent}=req.body;
    let itemidx=postArray.findIndex(i=>i.id==id)
    postArray[itemidx]={...postArray[itemidx],username:newusername,content:newcontent,id:id}
    res.redirect("/posts")
})
app.delete("/posts/:id",(req,res)=>{
    let {id}=req.params;
    postArray=postArray.filter(val=>val.id!=id);
    res.redirect("/posts");
})

 app.listen(port,()=>{
    console.log("App is listening on this port ",port );

 })