const express = require("express");
const app = express();
const path = require("path")
const port = 3000;
const data=require("./data.json")
app.use(express.urlencoded({ extended: true }))
app.use(express.json());
app.use(express.static(path.join(__dirname, "/public")))

//  app.get("/request",(req,res)=>{
//     const {username}=req.query;
//     res.send(`Hello @${username} wellcome you make a get request`)
//  })
//   app.post("/request",(req,res)=>{
   //     const {username}=req.body;
   //     console.log(username);
//     res.send(`Hello @${username} wellcome you make a post request`)
//  })
app.get("/", (req, res) => {
   res.send(`hello user this root page `)
})
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"))

app.get("/ig/:username", (req, res) => {
   const { username } = req.params;
   const value=data[username];
   res.render("instagram.ejs", { username,value });
})

console.log(data);
app.listen(port, () => {
   console.log("app is listening on this port :", port)
})

