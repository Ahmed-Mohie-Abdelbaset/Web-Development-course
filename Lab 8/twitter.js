const express = require("express");
const app = express();
app.use(express.json());

const posts = [
  {
    id: 1,
    name: "Name 1",
    content: "Lab 8",
    comments: [
      { comment: "Comment 1" },
    ]
  },
  {
    id: 2,
    name: "Name 2",
    content: "Lab 8,2",
    comments: []
  }
];

app.get("/posts", (req, res) => {
  res.json(posts);
});

app.get("/posts/:id", (req, res) => {
  const id = Number(req.params.id);
  for (let i = 0; i < posts.length; i++) {
    if (posts[i].id === id) {
      res.json(posts[i]);
      return;
    }
  }
  res.status(404).send("Post not found");
});

app.put("/posts/:id", (req, res) => {
  const id = Number(req.params.id);
  for (let i = 0; i < posts.length; i++) {
    if (posts[i].id === id) {
      posts[i].name = req.body["name"];
      posts[i].content = req.body["content"];
      res.status(200);
      res.end();
      return;
    }
  }
  res.status(404).send("Post not found");
});

app.delete("/posts/:id", (req, res) => {
  const id = Number(req.params.id);
  for (let i = 0; i < posts.length; i++) {
    if (posts[i].id === id) {
      posts.splice(i, 1);
      res.status(200);
      res.end();
      return;
    }
  }
  res.status(404).send("Post not found");
});

app.post("/posts", (req, res) => {
  const post = {
    id: posts.length + 1,
    name: req.body["name"],
    content: req.body["content"],
    comments: []
  };
  console.log(`Adding this new post ${JSON.stringify(post)}`);
  posts.push(post);
  console.log(`Posts: ${JSON.stringify(posts)}`);
  res.status(201);
  res.end();
});

app.get("/posts/:id/comments", (req, res) => {
  const id = Number(req.params.id);
  for (let i = 0; i < posts.length; i++) {
    if (posts[i].id === id) {
      res.json(posts[i].comments);
      return;
    }
  }
  res.status(404).send("Post not found");
});

app.post("/posts/:id/comments", (req, res) => {
  const id = Number(req.params.id);
  for (let i = 0; i < posts.length; i++) {
    if (posts[i].id === id) {
      const newComment = {
        comment: req.body["comment"]
      };
      posts[i].comments.push(newComment);
      res.status(200);
      res.end();
      return;
    }
  }
  res.status(404).send("Post not found");
});

app.get("/", (req, res) => {
  res.send("Hello from Express!");
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});