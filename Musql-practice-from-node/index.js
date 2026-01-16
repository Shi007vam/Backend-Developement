// const { faker } = require('@faker-js/faker');

// const mysql = require('mysql2');

// // Create the connection to database
// const connection = mysql.createConnection({
//     host: 'localhost',
//     user: 'root',
//     database: 'fromnode',
//     password: "Shivam@182107"
// });

// //with plcaholders  inserting the data into use table 
// // let q="insert into user (id,username,email,password) value (?,?,?,?)";
// // let arr=["123","123_newuser","abc@gmail.com","abc"];

// // try {
// //     connection.query(q,arr,(err, result) => {
// //         if (err)throw err;
// //         console.log(result);
// //     }) 

// // } catch (e) {
// //     console.log(e.message);
// // }

// // connection.end();

// // let q = "insert into user (id,username,email,password) value ?";
// // let arr = [["10", "10_newuser", "efg@gmail.com", "abc1023"],
// // ["140", "140_newuser", "abcef2345@gmail.com", "abcd2345"]
// // ];

// // try {
// //     connection.query(q, [arr], (err, result) => {
// //         if (err) throw err;
// //         console.log(result);
// //     })

// // } catch (e) {
// //     console.log(e.message);
// // }

// // connection.end();

// function createRandomUser() {
//     return [
//         faker.string.uuid(),
//         faker.internet.username(),
//         faker.internet.email(),
//         faker.internet.password(),        

//     ]
// }
// //inserting bulk data or inserting muliptle amount of data 100 data
// let q = "insert into user (id,username,email,password) value ?";
// let arr = [];
// for(let i=0;i<=100;i++){
//     arr.push(createRandomUser());
// }

// try {
//     connection.query(q, [arr], (err, result) => {
//         if (err) throw err;
//         console.log(result);
//     })

// } catch (e) {
//     console.log(e.message);
// }

// connection.end();
// // CJS

// // console.log(createRandomUser())


// const express= require("express");
// const app= express();
// const port=3000;
// const { faker } = require('@faker-js/faker');
// const mysql = require('mysql2');
// const connection=mysql.createConnection({
//     host:"localhost",
//     user:"root",
//     database:"fromnode",
//     password:"Shivam@182107"
// })
// app.get("/",(req,res)=>{
//     let q="select count(*) from user";
//     try{
//         connection.query(q,(err,result)=>{
//             if(err)throw err;
//             console.log(result[0]["count(*)"]);
//            res.send(`<h1>Hello Shivam this is root page </h1> ${result[0]["count(*)"].toString()}`);
//         })
//     }catch(e){
//         console.log(e.message);
//         res.send(`<h1>${e.message}</h1>`);
//     }
//     connection.end();

// }) 
// app.listen(port,()=>{
//     console.log("app is listening  on this port :",port);
// })

const express = require("express");
const app = express();
const port = 3000;
const path=require("path");
const methodOverride=require("method-override");
const {v4:uuidv4}=require("uuid")
app.use(express.urlencoded({extended:true}) );
app.use(express.json());
app.use(methodOverride("_method"));
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.static(path.join(__dirname,"public")));


const mysql = require("mysql2");
const { faker } = require('@faker-js/faker');
let connection=mysql.createConnection({
    host:"localhost",
    user:"root",
    database:"fromnode",
    password:"Shivam@182107"
})
function createRandomUser() {
    return [
        faker.string.uuid(),
        faker.internet.username(),
        faker.internet.email(),
        faker.internet.password(),        

    ]
}
app.get("/", (req, res) => {
    try {
        // let q="insert into newuserTable (id,username,email,password) value ?"
        let q="select count(*) from newuserTable"
        // let arr=[];
        //  for(let i=0;i<=99;i++){
        //     arr.push(createRandomUser());
        //  }
        connection.query(q,(err,result)=>{
            if(err)throw err;
            console.log(result);
            let count =result[0]["count(*)"];
            res.render("home.ejs",{count});
        })
        
    } catch (e) {
        console.log(e.message);
    }
})
//all user display route .......
app.get("/user",(req,res)=>{
    try{
        let q="select * from newuserTable";
        connection.query(q,(err,result)=>{
            if(err)throw err;
            // console.log(result[0]);
            // console.log(typeof result);
            res.render("AllUsers.ejs",{arr:result})
        })
    }
    catch(e){
        console.log(e.message);
    }
})
//edit Route
app.get("/user/:id/edit",(req,res)=>{
    let {id}=req.params;
    let q=`select * from newuserTable where id='${id}'`;
    try{
        connection.query(q,(err,result)=>{
            if(err) throw err;
            
            res.render("Edit.ejs",{user:result[0]})
        })
    }
    catch(e){
        console.log(e.message);
    }

})
app.patch("/user/:id",(req,res)=>{
 let {id}=req.params;
 let {username:newusername,password:enteredPassword}=req.body;
 try{
     let q=`select * from newuserTable where id='${id}'`
    connection.query(q,(err,result)=>{
        if(err)throw err;  
        console.log(result[0].password==enteredPassword);
        console.log(result[0].password);
        console.log(enteredPassword);
        if(result[0].password==enteredPassword){
            let q2=`update newuserTable set username='${newusername}' where id='${id}'`;
            connection.query(q2,(err1,result1)=>{
                if(err1) throw err1;
                console.log(result1);
                res.redirect("/user");
            })
        }
        else{
            res.send("The Credentials are not match ....");
        } 
    })
 }
 catch(e){
    console.log(e.message);
 }
})

app.delete("/user/:id",(req,res)=>{
    let {id}=req.params;
    try{
        let q=`delete from newuserTable where id='${id}'`
        connection.query(q,(err,result)=>{
            if(err)throw err;
            console.log(result);
            res.redirect("/user");
        })
    }  catch(e){
        console.log(e.message);
    }
})
app.get("/createuser",(req,res)=>{
    res.render("createuser.ejs");

})
app.post("/user",(req,res)=>{
    let {username,email,password}=req.body;
    let obj={username,email,password,id:uuidv4()}
    try{
        let q="insert into newuserTable (id,username,email,password) value (?,?,?,?)";
        connection.query(q,[id=uuidv4(),username,email,password,],(err,result)=>{
            if(err) throw err;
            console.log(result);
            res.redirect("/user");
        })
    }
    catch(e){
        console.log(e.message);
    }
    
})
app.listen(port, () => {
    console.log("app is listening on this port :", port);
})