const express = require("express");
const app = express();
const mongoose = require('mongoose');
const path = require("path");
const Chat = require("./models/chat.js");
const methodOverride = require("method-override");
const ExpressError = require("./ExpressError");

app.set("views",path.join(__dirname,"views"));
app.set("view engine","ejs");
app.use(express.static(path.join(__dirname,"public")));
app.use(express.urlencoded({extended: true}));
app.use(methodOverride("_method"));

main().then(() =>{
    console.log("coneection successful");
})
    .catch(err => console.log(err));

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/fakewhatsapp');
}

// let chat1 = new Chat({
//     from: "anu",
//     to: "renu",
//     msg: "hii!",
//     created_at: new Date(),
// });

// chat1.save().then((res) =>{
//     console.log(res);
// })

//Index route
app.get("/chats",async (req,res) =>{
    try{
        let chats = await Chat.find();
        // console.log(chats);
        res.render("index.ejs", { chats });
    }
    catch(err){
        next(err);
    }
    
});

//New Route
app.get("/chats/new" , (req,res) =>{
    // throw new ExpressError(404, "Page not found");
    res.render("new.ejs");
});

//create route
app.post("/chats", async (req,res, next) =>{
    try{
        let {from,msg,to} = req.body;
        let newChat = new Chat({
            from: from,
            msg: msg,
            to: to,
            created_at: new Date(),
        });

        await newChat.save()
        // .then(res =>{
        //     console.log("chat waas created");
        // }).catch(err =>{
        //     console.log(err);
        // });
        res.redirect("/chats");
    }catch(err){
        next(err);
    }
});

function asyncWrap( fn ){
    return function (req, res, next) {
        fn(req, res, next).catch(err => next(err));
    }
}

//new - Show route(error handling)
app.get("/chats/:id", asyncWrap(async (req, res, next) => {
        let {id} = req.params;
        let chat = await Chat.findById(id);
        if(!chat){
            // next(new ExpressError(404, "Chat not found"));
            throw new ExpressError(404, "Chat not found");
        }
        res.render("edit.ejs", {chat});
    
    
}));

//edit route
app.get("/chats/:id/edit", async (req,res) =>{
    try{
        let {id} = req.params;
        let chat = await Chat.findById(id);
        res.render("edit.ejs", {chat});
    }
    catch(err){
        next(err);
    }
});

//update route
app.put("/chats/:id", async (req,res) =>{
    try{
            let {id} = req.params;
        let {msg: newMsg} = req.body;
        let updatedChat = await Chat.findByIdAndUpdate(id , 
            {msg: newMsg}, {runValidators: true}, {new: true});
        console.log(updatedChat);
        res.redirect("/chats");
    }
    catch(err){
        next(err);
    }
});

//delete chat
app.delete("/chats/:id", async (req, res) =>{
    try{
        let {id} = req.params;
        let deleteChat = await Chat.findByIdAndDelete(id);
        console.log(deleteChat);
        res.redirect("/chats");
    }
        catch(err){
        next(err);
    }
})

app.get("/", (req,res) =>{
    res.send("root is working");
});

const handleVlidationErr = (err) =>{
    console.log("This was a Validation error. Please follow the rules");
    console.dir(err.message);
    return err;
};

app.use((err, req, res, next) => {
    console.log(err.name);
    if(err.name === "ValidationError"){
        err = handleVlidationErr(err);
    }
    next(err);
})

app.all(/(.*)/, (req, res, next) =>{
    next(new ExpressError(404, "Page not found"));
});

//Error handling middleware
app.use((err, req, res, next) => {
    let{ status = 500, message = "Something went Wrong" } = err;
    res.status(status).send(message);
});

app.listen(8080, () => {
    console.log("server is listening on port 8080");
});