const mongoose = require('mongoose');

const dbConnect = async () => {
    try {

        const DB_NAME = {
            dbName: "React_19",
        };

        const connect = await mongoose.connect(process.env.CONNECTION_STRING, DB_NAME)
        console.log(`Database connected : ${connect.connection.host}, ${connect.connection.name}`)

    } catch (error) {
        console.log(err);
        process.exit(1);
    }
}

module.exports = dbConnect;