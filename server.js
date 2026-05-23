const express = require("express");

const app = express();

require("dotenv").config();

// parse requests of content-type - application/json

app.use(express.json());

app.get("/", (req, res) => {

res.json({ message: "Welcome to my sql application." });
});

let userRoutes = require('./routes/userRoutes');
let postRoutes = require("./routes/postRoutes");
let likeRoutes = require("./routes/likeRoutes");
let commentRoutes = require("./routes/commentRoutes");

app.use('/api/users', userRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/likes', likeRoutes);
app.use('/api/comments', commentRoutes);

// set port, listen for requests
const PORT = process.env.PORT || 8081;
app.listen(PORT, () => {
console.log(`Server is running on port ${PORT}.`);
});