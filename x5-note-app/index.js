const express = require("express");
const app = express();
const port=3000;
const path=require("path");
const {v4:uuidv4}=require("uuid");
const methodOverride=require("method-override");
app.use(express.static(path.join(__dirname,"public")));
app.use(methodOverride("_method"));
app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
let NoteArray=[
    {Note:"The Demmo Note",id:uuidv4(),date:new Date()},
]
app.get("/",(req,res)=>{
    res.send("<h1>Hello shivam this is root page </h1>");
    console.log("Directory name",__dirname)
    console.log("file name",__filename)
})

app.get("/Notes",(req,res)=>{
    res.render("Allnotes.ejs",{NoteArray})
})
app.get("/Notes/new",(req,res)=>{
    res.render("new.ejs")

})
app.post("/Notes",(req,res)=>{
    let {Note,date:PostDate}=req.body;
     console.log(Note,PostDate,"postdata");
    let obj={
        Note,date:PostDate,id:uuidv4()
    } 
    NoteArray.push(obj);
    res.redirect("/Notes")
})

app.get("/Notes/view/:id",(req,res)=>{
    let {id}=req.params;
    let obj=NoteArray.find(val=>val.id==id);
    res.render("view.ejs",{i:obj})
})
app.get("/Notes/edit/:id",(req,res)=>{
    let {id}=req.params;
    console.log(id);
    let obj=NoteArray.find(val=>val.id==id);
    console.log("obj",obj);
    console.log(obj.date);
    
    res.render("edit.ejs",{i:obj})
})

app.patch("/Notes/:id",(req,res)=>{
    let {id}=req.params;
     let {Note,date}=req.body;
     let idx=NoteArray.findIndex(val=>val.id==id);
     console.log(Note,date,"patchdata");
    let obj={
        Note,date,id
    } 
    NoteArray[idx]=obj;
    res.redirect("/Notes")

})
app.delete("/Notes/:id",(req,res)=>{
       let {id}=req.params;
       NoteArray=NoteArray.filter(val=>val.id!=id);
        res.redirect("/Notes")
})
app.listen(port,()=>{
    console.log("app is listenng on this port :",port )
})