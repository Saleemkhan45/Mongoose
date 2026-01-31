const mongoose = require("moongoose");

const conectDB = async () => {
    try {
        await mongoose.conect("mongodb://127.0.0.1:227");
        console.log("mongoDB connect")
    } catch (error) {
        console.log("DB err" error)
    }
}
module.exports = conectDB