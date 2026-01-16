import express from "express"
const app=express();
const port=3000;
app.listen(port,()=>{
    console.log(`The server is now listening on port ${port}`)
})
// app.get('/', (req, res) => {
//   res.send('Hello World')
// })

// app.listen(port)
// app.use((req,res)=>{
//     console.log("request received");
//     // console.log(req);
//     res.send({
//         fruite:"apple",
//         color:"red"
//     })
// })
// app.get("/",(req,res)=>{
//     res.send("Hello Shivam i am root path")

// })
// app.get("/Home/:username/:id",(req,res)=>{
//     let {username,id}=req.params
//     let word=`<h1> Welcome @${username} and your id is ${id}</h1>`
//     res.send(word)   

// })

// app.get("/search",(req,res)=>{
//     const {q}=req.query
//     if(!q)res.send("<h1>No records in  the database </h1>")

//     res.send(`<h1>The searched results are ${q} </h1>`)
// })
 app.get("/search",(req,res)=>{
    const {q,id}=req.query
    console.log(q,id)
    if(!q)res.send("<h1>No records in  the database </h1>");

    res.send(`<h1>Welcome @${q} and your userid is ${id}</h1>`)



 })
 app.get("/:username/:id",(req,res)=>{
    const {username,id}=req.params
    console.log(username,id)
    if(!username)res.send("<h1>No records in  the database </h1>");

    res.send(`<h1>Welcome @${username} and your userid is ${id}</h1>`)



 })