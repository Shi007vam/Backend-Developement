const express = require("express");
const app = express();
const port = 3000;
const path = require("path");
const mysql = require("mysql2");
const { v4: uuidv4 } = require("uuid");
const methodOverride=require("method-override");
app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(methodOverride("_method"));
app.use(express.urlencoded({extended:true}));
app.use(express.json());

//connection with my sql
const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    database: "todolist", 
    password: "Shivam@182107"
})


app.get("/", (req, res) => {
    res.send("<h1>Hello Shivam This is root route </h1>")
})

app.get("/todo", (req, res) => {
    try {
        let q = "select * from list";
        connection.query(q, (err, result) => {
            if (err)throw new Error("Error in fetching Todos");
            // console.log(result);
            res.render("AllTodo.ejs", { arr: result });
        })

    } catch (e) {
        console.log(e.messgae);
    }

})
app.get("/todo/create", (req, res) => {
    res.render("NewTodo.ejs");
})
app.post("/todo", (req, res) => {
    try {
        let q = "insert into list (id,task)  value (?,?)";
        let { task } = req.body;

        connection.query(q, [id = uuidv4(), task], (err, result) => {
            if (err)throw new Error("Error in creating Todos");
            // console.log(result);
            res.redirect("/todo");
        })
    } catch (e) {
        console.log(e.message);
    }
})

app.get("/todo/:id/edit",(req,res)=>{
    let {id}=req.params;
    try{

        let q=`select * from list where id=(?)`
        connection.query(q,id,(err,result)=>{
            if(err)throw new Error("Error is getting the edit task object ");
            console.log(result);
          res.render("Edit.ejs",{result:result[0]});
        })
    }catch(e){
        console.log(e.messgae);
    }
})
app.patch("/todo/:id",(req,res)=>{
    let {id}=req.params;
    let {task}=req.body;
    try{
        let q=`update list set task='${task}' where id='${id}'`;
        connection.query(q,(err,result)=>{
            if(err)throw new Error("Error in making the patch request");
            console.log( result );
            res.redirect("/todo");
        })
    }
    catch(e){
        console.log(e.message);
    }

})
app.delete("/todo/:id",(req,res)=>{
    let{id}=req.params;

    try{
        let q="delete from list where id=?";
        connection.query(q,id,(err,result)=>{
            if(err)throw new Error("Error inmaking delete request");
            console.log(result);
            res.redirect("/todo")

        })
    }catch(e){
        console.log(e.message);
    }
})
app.listen(port, () => {
    console.log("App is listening on this port :", port)
})