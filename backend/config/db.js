import mongoose from "mongoose";

const connectDB = async () => {

    try {
        mongoose.connection.on('connected', () => {
            console.log("DB Connected");
        })
        await mongoose.connect(`${process.env.MONGODB_URI}/e-commerce`)
    } catch (error) {
        console.log("DB Connection Error: ", error.message);
        console.log("Please make sure MongoDB is running and your connection string is correct.");
    }

}

export default connectDB;
