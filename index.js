import express from 'express';
import path from 'path';
import mongoose from 'mongoose';
import 'dotenv/config';
import post from './models/posts.js';
import methodOverride from 'method-override';

const app = express();
const{MONGO_URL, PORT} = process.env;

app.set("view engine", "ejs");
app.set("views", path.join(import.meta.dirname, "views"));
app.use(express.static(path.join(import.meta.dirname, "public")));
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(methodOverride('_method'));


mongoose
.connect(MONGO_URL)
.then(() => console.log("Mongo db is connected successfully"))
.catch((err) => console.log(err));


app.get("/posts", async (req, res) => {
    const posts = await post.find();
    res.render("index.ejs", {posts});
    console.log(posts);
})

app.get("/posts/new", (req, res) => {
    res.render("new.ejs");
})

app.post("/posts", async(req, res) => {
    let {username, content} = req.body;
    await post.create({username, content});
    res.redirect("/posts");
})

app.get("/posts/:id/edit", async(req,res) => {
    let {id} = req.params;
    let pst = await post.findById(id);
    res.render("edit.ejs", {pst});
})

app.patch("/posts/:id", async(req, res) => {
    try{
       let {id} = req.params;
       let {content} = req.body;
       await post.findByIdAndUpdate(id, {content}, {runValidators: true, new: true});
       res.redirect("/posts");
    }catch(err){
       console.log(err);
    } 
})

app.delete("/posts/:id", async(req, res) => {
    try{
      let {id} = req.params;
      await post.findByIdAndDelete(id);
      res.redirect("/posts");
    }catch(err){
        console.log(err);
    }
})

app.listen(PORT, () => {
    console.log("app is listening on port", PORT);
})


