const mongoose = require("mongoose");
const Chat = require("./models/chat");

main()
.then(() =>{
    console.log("Connection Successful");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

let allchats = [{
    from:"Neha",
    to: "Priya",
    msg:"send me your exam sheets",
    created_at: new Date(),
},
{
    from:"Ram",
    to: "Sita",
    msg:"send me your Admit Card",
    created_at: new Date(),
},
{
    from:"Neetu",
    to: "Prajjwal",
    msg:"How are you?",
    created_at: new Date(),
},
{
    from:"Ritu",
    to: "Ashua",
    msg:"Yess",
    created_at: new Date(),
},
];

Chat.insertMany(allchats);
