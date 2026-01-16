const express=require("express");
const app=express();
const port=3000;
const path=require('path')
const {v4:uuidv4}=require("uuid");
const methodOverride=require("method-override");
app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname,"public")));
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));

app.get("/",(req,res)=>[
    res.send("<h1>Hello Shivam this root page .......</h1>")
])

let todoArray=[
    {
        Task:'Coding',
        date:new Date(),
        id:uuidv4(),
        IsComplete:false

    },
     {
        Task:' keep Coding',
      date:new Date(),
        id:uuidv4(),
        IsComplete:false
    },
     {
        Task:'Please keep Coding until get a job ',
        date:new Date(),
        id:uuidv4(),
        IsComplete:false
    }
];
app.get("/todo",(req,res)=>{
    res.render("Alltodos.ejs",{val:todoArray});
})
app.get("/todo/:id/edit",(req,res)=>{
    let {id}=req.params;
    let val=todoArray.find(val=>val.id==id);
    let {date}=val;
    let c=new Date(date);
    console.log("c",c);
    res.render('edit.ejs',{val})
})
app.patch("/todo/:id",(req,res)=>{
    let {id}=req.params;
    console.log(req.body);
    let {Task:NewTask,date:NewDate}=req.body;
    console.log(NewTask,NewDate);
    let todoidx=todoArray.findIndex(val=>val.id==id);
    todoArray[todoidx]={...todoArray[todoidx],Task:NewTask,date:NewDate};
    res.redirect("/todo");

})

// creating a post request 
app.get("/todo/new",(req,res)=>{
    res.render("new.ejs")
})
app.post("/todo",(req,res)=>{
    let {Task,date}=req.body;
    date=new Date(date).toLocaleDateString();
    let obj={Task,date,id:uuidv4()};
    todoArray.push(obj);
    res.redirect("/todo");
})

//deleting the todos 
app.delete("/todo/:id",(req,res)=>{
    let {id}=req.params;
    console.log("delete",id)
    todoArray=todoArray.filter(val=>val.id!=id);
    res.redirect("/todo")
    
})


//is complete  functionality 

app.patch("/todo/:id/check",(req,res)=>{
    let {id}=req.params;
    let {isComplete:newvalue}=req.body ;
    console.log("patch ",newvalue);
     let idx=todoArray.findIndex(val=>val.id==id);
     todoArray[idx]={...todoArray[idx],IsComplete:newvalue=="on"?true:false}
     console.log(todoArray);
     res.redirect("/todo")
})

app.listen(port,()=>{
    console.log("app is listening on this port :",port);
})