'use strict'
const User = require('./user') //require the model
const Post = require('./post')
const Like = require('./like')
const Comment = require('./comment')

async function init() {
await User.sync();
await Post.sync(); 
await Like.sync();
await Comment.sync();// sync the model
// also sync any extra models here
};

init();

// Sequelize will auto-generate foreign key column names based on the table names
// Post.belongsTo(User);
// User.hasMany(Post);

module.exports = {
User, Post, Like, Comment // export the model
// also export any extra models here
};