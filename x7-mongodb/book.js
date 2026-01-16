const mongoose=require("mongoose");
async function connectdb(){
    await mongoose.connect("mongodb://127.0.0.1:27017/dbpractice1");

}
connectdb().then(data=>console.log("Sucessfully connected to db"))
.catch(e=>console.log(e.message ));
// console.log(mongoose.connection);
const BookSchema=new mongoose.Schema({
    title:{
        type:String,
        required:[true,"This field is required plz fillit out"]
    },
    price:{
        type:Number
    },
    discount:{
        type:Number,
        default:0
    }
})

// console.log(BookSchema)
const Book=mongoose.model("Book",BookSchema);
// const book1=new Book({
//     title:"Jai Shri Ram",
//     price:1000000000
// })
// book1.save();

// Book.insertMany([
//     {title:"abc",price:430},
//     {title:"xyz",price:254},
//     {title:"asd",price:765},
    
// ])
// .then(data=>console.log(data))
// .catch(e=>e.message);

// const book2=new Book({
//     price:500
// })
// book2.save().then(data=>console.log(data))
// .catch(e=>console.log(e.message));
 