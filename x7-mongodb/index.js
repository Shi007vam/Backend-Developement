// const mongoose=require("mongoose");

// async function connectMongodb(){
//     await mongoose.connect("mongodb://127.0.0.1:27017/dbpractice1");
// }
// connectMongodb().then((val)=>{
//     console.log("Successfully connected with mongoDB");
// })
// .catch(e=>console.log(e.message));


// //making the Schema of the user collection(table)

// const userSchema= new mongoose.Schema({
//     name:String,
//     email:String,
//     age:Number
// })

// const User=mongoose.model("User",userSchema);

// const user1=new User({name:"Shivam",email:"abc@mail.com",age:23});
// const user2=new User({name:"Shivam1",email:"abchhhh@mail.com",age:22});
// user1.save();
// user2.save();

//  User.insertMany([
//     {name:"xyz",email:"xyz@mail.com",age:34},
//     {name:"abc",email:"abc@mail.com",age:44},
//     {name:"cbd",email:"cbd@mail.com",age:55},
//  ]).then(val=>console.log(val));


// User.find().then(data=>console.log(data));

// User.find({age:{$lt:25}})
// .then(data=>console.log(data));

// User.findOne({name:"Shivam"})
// .then(data=>console.log(data));

// User.findById({_id:"6964956ac58554fad2e9dd0c"})
// .then(data=>console.log(data));

// User.updateOne({name:"Shivam"},{age:7})
// .then(data=>console.log(data));

// User.updateMany({age:{$gt:40}},{age:60})
// .then(data=>console.log(data));


const mongoose=require("mongoose");
async function connectMongoDB(){
    await mongoose.connect("mongodb://127.0.0.1:27017/dbpractice1") ;
}
connectMongoDB().then(val=console.log("Successfully conected with mongodb"))
.catch(e=>console.log(e.message));
const skillHubSchema= new mongoose.Schema({
    name:String,
    email:String,
    age:Number
})
const skillHub=mongoose.model("skillHub",skillHubSchema);
const user1=new skillHub({name:"Shivam",email:"Shivam@mail.com",age:40});
// user1.save().then(data=>console.log(data))

const user2=new skillHub({name:"Shivam2",email:"Shivam2@mail.com",age:40});
// user2.save().then(data=>console.log(data));

// skillHub.insertMany([
//     {name:"abc",email:"abc@mail.com",age:44},
//     {name:"cbd",email:"cbd@mail.com",age:67},
//     {name:"xyz",email:"xyz@mail.com",age:25},
// ])
// .then(data=>console.log(data))
// .catch(err=>console.log(err.message));


// skillHub.find().then(data=>console.log(data))
// .catch(err=>console.log(err.message));

// skillHub.findOne({age:{$eq:40}})
// .then(data=>console.log(data))
// .catch(err=>console.log(err.message));


// skillHub.findById({_id:'69663d3407a0b4895e197cd1'})
// .then(data=>console.log(data))
// .catch(err=>console.log(err.message));

// skillHub.updateOne({age:25},{name:"xyz (Edited)"})
// .then(data=>console.log(data))
// .catch(err=>console.log(err.message));

// skillHub.updateMany({age:40},{age:7})
// .then(data=>console.log(data))
// .catch(err=>console.log(err.message));


skillHub.findByIdAndDelete({_id:'69663d3407a0b4895e197cd0'})
.then(data=>console.log(data))
.catch(e=>console.log(e.message));
 

