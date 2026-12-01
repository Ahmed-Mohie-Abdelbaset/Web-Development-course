# Mini-Twitter REST API (Lab 8)

A Node.js and Express backend implementing CRUD operations for posts and comments using in-memory arrays.

## Setup & Run

1. Install dependencies: `npm install`
2. Start the server: `node twitter.js`
3. Base URL: `http://localhost:3000`

---

## API Endpoints

### 1. Get All Posts
* **Method:** GET
* **Endpoint:** `/posts`
* **Response (`200 OK`):** `[{"id": 1, "name": "Name 1", "content": "Lab 8", "comments": [{"comment": "Comment 1"}]}]`

### 2. Get a Single Post
* **Method:** GET
* **Endpoint:** `/posts/:id`
* **Path Parameters:** `id` (number) - ID of the post.
* **Response (`200 OK`):** Returns the matching post object.
* **Error (`404 Not Found`):** `"Post not found"`

### 3. Create a Post
* **Method:** POST
* **Endpoint:** `/posts`
* **Request Body (`application/json`):** `{"name": "Post Title", "content": "Post content text"}`
* **Response:** `201 Created`

### 4. Update a Post
* **Method:** PUT
* **Endpoint:** `/posts/:id`
* **Path Parameters:** `id` (number) - ID of the post to update.
* **Request Body (`application/json`):** `{"name": "Updated Title", "content": "Updated content text"}`
* **Response:** `200 OK`
* **Error (`404 Not Found`):** `"Post not found"`

### 5. Delete a Post
* **Method:** DELETE
* **Endpoint:** `/posts/:id`
* **Path Parameters:** `id` (number) - ID of the post to delete.
* **Response:** `200 OK`
* **Error (`404 Not Found`):** `"Post not found"`

### 6. Get Post Comments
* **Method:** GET
* **Endpoint:** `/posts/:id/comments`
* **Path Parameters:** `id` (number) - ID of the post.
* **Response (`200 OK`):** `[{"comment": "Comment 1"}]`
* **Error (`404 Not Found`):** `"Post not found"`

### 7. Add a Comment to a Post
* **Method:** POST
* **Endpoint:** `/posts/:id/comments`
* **Path Parameters:** `id` (number) - ID of the post.
* **Request Body (`application/json`):** `{"comment": "Your comment text"}`
* **Response:** `200 OK`
* **Error (`404 Not Found`):** `"Post not found"`