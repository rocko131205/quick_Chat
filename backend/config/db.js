import { MongoClient } from "mongodb";
import dotenv from 'dotenv';

dotenv.config();

const mongoURI = process.env.MONGODB_URI || "mongodb://localhost:27017";
const client = new MongoClient(mongoURI);
let db;

const connectDB = async () => {
    try {
        await client.connect();
        db = client.db("chatApp");
        console.log('Connected to MongoDB successfully');

        await db.collection("users").createIndex({ email: 1 }, { unique: true });
    } catch (err) {
        console.error('Error connecting to MongoDB:', err);
    }
};

const getDB = () => db;

export { connectDB, getDB };
