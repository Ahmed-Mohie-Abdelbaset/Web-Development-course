const express = require("express");
const mongoose = require("mongoose");
const Posts = require("./models/postsSchema");

const app = express();
app.use(express.json());

const uri = "mongodb+srv://ahmed4213838_db_user:cro9GG1kFjWJ2h9o@webdevlab9.scaxozy.mongodb.net";

const databaseConnect = async () => {
  try {
    await mongoose.connect(uri);
    console.log("Successful Connection to MongoDB");
  } catch (error) {
    console.log(error);
  }
};

databaseConnect();

app.get("/posts", async (req, res) => {
  try {
    const allPosts = await Posts.find();
    res.json(allPosts);
  } catch (error) {
    res.status(500).send(error.message);
  }
});

app.get("/posts/:id", async (req, res) => {
  try {
    const post = await Posts.findById(req.params.id);
    if (!post) {
      return res.status(404).send("Post not found");
    }
    res.json(post);
  } catch (error) {
    res.status(404).send("Post not found");
  }
});

app.put("/posts/:id", async (req, res) => {
  try {
    const updatedPost = await Posts.findByIdAndUpdate(
      req.params.id,
      {
        $set: {
          name: req.body["name"],
          content: req.body["content"]
        }
      },
      { new: true }
    );
    if (!updatedPost) {
      return res.status(404).send("Post not found");
    }
    res.status(200).json(updatedPost);
  } catch (error) {
    res.status(404).send("Post not found");
  }
});

app.delete("/posts/:id", async (req, res) => {
  try {
    const result = await Posts.deleteOne({ _id: req.params.id });
    if (result.deletedCount === 0) {
      return res.status(404).send("Post not found");
    }
    res.status(200).send("Post deleted successfully");
  } catch (error) {
    res.status(404).send("Post not found");
  }
});

app.post("/posts", async (req, res) => {
  try {
    const newPost = await Posts.create({
      name: req.body["name"],
      content: req.body["content"],
      comments: []
    });
    console.log(`Adding this new post ${JSON.stringify(newPost)}`);
    res.status(201).json(newPost);
  } catch (error) {
    res.status(500).send(error.message);
  }
});

app.get("/posts/:id/comments", async (req, res) => {
  try {
    const post = await Posts.findById(req.params.id);
    if (!post) {
      return res.status(404).send("Post not found");
    }
    res.json(post.comments);
  } catch (error) {
    res.status(404).send("Post not found");
  }
});

app.post("/posts/:id/comments", async (req, res) => {
  try {
    const post = await Posts.findById(req.params.id);
    if (!post) {
      return res.status(404).send("Post not found");
    }
    post.comments.push({ comment: req.body["comment"] });
    await post.save();
    res.status(200).json(post.comments);
  } catch (error) {
    res.status(404).send("Post not found");
  }
});

app.get("/", (req, res) => {
  res.send("Hello from Express!");
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});