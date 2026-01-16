const express=require("express");
const app=express();
const port=3000;
const path=require("path");
const mysql=require("mysql2");
const { v4: uuidv4 } = require("uuid");
const methodOverride=require("method-override")
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.static(path.join(__dirname,"public")));
app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use(methodOverride("_method"));

//connexting th mysql db 

const connection=mysql.createConnection({
    user:"root",
    host:"localhost",
    database:"noteapp",
    password:"Shivam@182107"

})


//making post request

app.get("/note/create",(req,res)=>{
    res.render("NewNote.ejs");
})
app.post("/note",(req,res)=>{
    try{
        let q="insert into notelist (id,title,description) values (?,?,?)"
        let {title,description}=req.body;
        console.log(title,description);
        
        connection.query(q,[id=uuidv4(),title,description],(err,result)=>{
            
            if(err)throw new Error("Problem in inserting data ");
            // console.log(result );
            res.redirect("/note");
        })
    }catch(e){
        console.log(e.message)
    }

})
app.get("/note",(req,res)=>{
    
    try{
        let q="select * from notelist"
        connection.query(q,(err,result)=>{
            if(err)throw new Error("Problem in inserting data ");
            // console.log(result );
            res.render("AllNote.ejs",{val:result})
        })
    }catch(e){
        console.log(e.message)
    }

})


//making the edit functionality 
 app.get("/note/:id/edit",(req,res)=>{
    let {id}=req.params;
    try{
        let q="select * from notelist where id=(?)";
        connection.query(q,[id],(err,result)=>{
            if(err)throw new Error("Problem in getting edit data ");
            // console.log("inside edit ",result)
            res.render("Edit.ejs",{val:result[0]});
        })
    }catch(e){
        
        console.log(e.message);
    }
 })
 app.patch("/note/:id",(req,res)=>{
let {id}=req.params;
let {title,description}=req.body;
console.log("inside patch",id);
console.log(id,title,description);
try{
    let q="update notelist set title=?,description=? where id=?";
    connection.query(q,[title,description,id],(err,result)=>{
        if(err)throw new Error("Problem in patch request ");
        console.log(result);
        res.redirect("/note");
    })
}catch(e){
    console.log(e.message);
}
 })
 app.delete("/note/:id",(req,res)=>{
    let {id}=req.params;
    try{
        let q="delete from notelist where id=?";
        connection.query(q,[id],(err,result)=>{
            if(err)throw new Error("Problem in Delete request");
            console.log(result);
            res.redirect("/note");
    })
    }catch(e){
        console.log(e.message);
    }
 })
app.get("/",(req,res)=>{
    res.send("<h1>Hello Shivam This root Route </h1>");
  
})
app.listen(port,()=>{
    console.log("App is listening on theis port ",port); 
})