// import express from "express";
// import path  from "path";
// import { fileURLToPath } from "url";


// const app=express();
// const port=3000;
// app.listen(port,()=>{
//     console.log("The app is listening on this port ",port)
// })
const data={
  "cats": {
    "name": "cats",
    "followers": 25000,
    "following": 5,
    "posts": [
      {
        "image": "https://plus.unsplash.com/premium_photo-1677545182067-26ac518ef64f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y2F0c3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
        "likes": 200,
        "comments": 17
      },
      {
        "image": "https://images.unsplash.com/photo-1592194996308-7b43878e84a6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2F0c3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
        "likes": 312,
        "comments": 19
      },
      {
        "image": "https://images.unsplash.com/photo-1577023311546-cdc07a8454d9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Y2F0c3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
        "likes": 1065,
        "comments": 200
      }
    ]
  },
  "dogs": {
    "name": "dogs",
    "followers": 75000,
    "following": 150,
    "posts": [
      {
        "image": "https://images.unsplash.com/photo-1598133894008-61f7fdb8cc3a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8ZG9nc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
        "likes": 3000,
        "comments": 41
      },
      {
        "image": "https://images.unsplash.com/photo-1552053831-71594a27632d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGRvZ3N8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
        "likes": 2500,
        "comments": 32
      },
      {
        "image": "https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGRvZ3N8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
        "likes": 500,
        "comments": 6
      }
    ]
  }
}


// app.set("view engine","ejs")
// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);
// app.set("views",path.join(__dirname,"/views"))
// app.get("/",(req,res)=>{
//     res.render("home.ejs",{Randoms:Math.floor(Math.random()*9+1)})

// })
// app.get("/ig/:username",(req,res)=>{
//     let{ username}=req.params;
//     let value=data[username]
//     console.log(value)
//     if(value){
//         res.render("instagram.ejs",{value})

//     }
//     else{
//         res.render("error.ejs")
//     }
// })


// console.log(data)

import express from "express"
import path from "path";
import { fileURLToPath } from "url";
 const app=express();
const port =3000;
 app.listen(port,()=>{
  console.log("app is listening on this port ",port );
 })
 app.set("view engine","ejs");
 const __filename=fileURLToPath(import.meta.url);
 const __dirname=path.dirname(__filename);
 app.set("views",path.join(__dirname,"views"))
 app.get("/",(req,res)=>{
  res.render("home.ejs")
 })

 app.get("/ig/:username",(req,res)=>{
  const {username}=req.params;
  const value=data[username];
  if(value){
    res.render("instagram",{value})
  }
 })

 app.use(express.static(path.join(__dirname,"public")));
