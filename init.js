const mongoose = require('mongoose');
const Chat = require("./models/chat.js");

main().then(() =>{
    console.log("coneection successful");
})
    .catch(err => console.log(err));

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/fakewhatsapp');
}

// let chat1 = new Chat({
//     from: "neha",
//     to: "rahul",
//     msg: "hii rahul, please send me your exam sheets",
//     created_at: new Date(),
// });

let allChats = [
    {
    from: "neha",
    to: "rahul",
    msg: "hi rahul,send me ur exam sheets",
    created_at: new Date(),
    },
    {from: "rohith",
    to: "mohith",
    msg: "hello buddy, how r u",
    created_at: new Date(),
    },
    {
    from: "amith",
    to: "sumith",
    msg: "ok yaar, bye good night",
    created_at: new Date(),
    },
    {
    from: "rani",
    to: "moni",
    msg: "hii dea, good morning",
    created_at: new Date(),
    },
    {
    from: "remo",
    to: "memo",
    msg: "oh ho, it;s too funny",
    created_at: new Date(),
    },
    {
    from: "tony",
    to: "steave",
    msg: "on ur right",
    created_at: new Date(),
    },
    {
    from: "ramesh",
    to: "suresh",
    msg: "bye..bye",
    created_at: new Date(),
    },
    {
    from: "lohith",
    to: "punith",
    msg: "take care",
    created_at: new Date(),
    },
];

Chat.insertMany(allChats);