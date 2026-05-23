const { DataTypes, Model } = require("sequelize");
let dbConnect = require("../dbConnect");
const sequelizeInstance = dbConnect.Sequelize;
class Comment extends Model { }
// Sequelize will create this table if it doesn't exist on startup
Comment.init({
userID: {
type: DataTypes.INTEGER, allowNull: false, autoIncrement:
true, primaryKey: true
},
postID: {
type: DataTypes.INTEGER, allowNull: false
},
comment: {
type: DataTypes.STRING, allowNull: false
},
dateCreated: {
type: DataTypes.DATE, allowNull: false
},
dateUpdated: {
    type: DataTypes.DATE, allowNull: false
}},
{
sequelize: sequelizeInstance, modelName: 'comments', // use lowercase plural format
timestamps: false, freezeTableName: true
}
)
module.exports = Comment;