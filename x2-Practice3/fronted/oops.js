// let arr=[1,2,3]
// console.log(arr);
// arr.talk=()=>{
//     console.log("i am arr");
// }

// let arr2=[1,2,3]
// console.log(arr2);
// arr2.talk=()=>{
//     console.log("i am arr");
// }

// function Person(name){
//     this.name=name
//     console.log(this.name)
//     console.log(this)
// }
// let s1=new Person("shivam");
// let s2=new Person("shivam2");
// Person.prototype.talk=function(){
//     console.log("hii my name is ",this.name)
// }
// s1.talk();
// s2.talk();
// console.log(s1.talk()==s2.talk())


// class Dog{
//     constructor(name){
//         this.name=name
//     }

//     talk(){
//       console.log("hii this is ",this.name)  
//     }
// }
// let d1=new Dog("sd");
// d1.talk()

// class Man{
//     constructor(name){
//         this.name=name;
//     }
//     hii(){
//         console.log("hii my name is ",this.name)
//     }
// }

// class shivam extends Man {
//     constructor(name){
//         // super(name);
//         console.log(super());
//     }
// }
// let s1=new shivam("Shivam Ranjan Moharana");
// s1.hii()


function Coustomer(name,balance) {
    // let's assume that coustomer opening account with some deposit amount 
    this.name = name;
    this.balance = balance;
    let obj = { type: "deposit", amount: this.balance }
    this.transaction = [obj];


}

Coustomer.prototype.deposit = function(amount) {
    this.balance += amount;
    let obj = { type: "deposit", amount: amount }
    this.transaction.push(obj)
}
Coustomer.prototype.withdrew = function (amount) {
    if(this.balance<=0 ||this.balance<amount){
        console.log("insufficent balance ");
        return;
    }
    this.balance -= amount;
    let obj = { type: "withdrew", amount: amount }
    this.transaction.push(obj)
}
Coustomer.prototype.showbalanceAndTransactions = function (amount){
   console.log(this.name,"Your Balance is :",this.balance);
   console.log("Your Transactions")
   console.log(this.transaction);
}
const coustomer1=new Coustomer("Shivam Ranjan Moharana",100000)