const { DataTypes, Model } = require("sequelize");
let dbConnect = require("../dbConnect");
const sequelizeInstance = dbConnect.Sequelize;
class Like extends Model { }
// Sequelize will create this table if it doesn't exist on startup
Like.init({
postID: {
type: DataTypes.INTEGER, allowNull: false, autoIncrement:
true, primaryKey: true
},
userID: {
type: DataTypes.INTEGER, allowNull: false
},
likedAt: {
type: DataTypes.DATE, allowNull: false
}},
{
sequelize: sequelizeInstance, modelName: 'likes', // use lowercase plural format
timestamps: false, freezeTableName: true
}
)
module.exports = Like;