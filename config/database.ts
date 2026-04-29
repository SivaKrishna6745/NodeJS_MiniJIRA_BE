import 'dotenv/config';
import mongoose from 'mongoose';

const user = process.env.DB_USER || '';
const pass = process.env.DB_PASS || '';

const uri = `mongodb+srv://${user}:${pass}@cluster0.ojntbid.mongodb.net/NodeJS_Capstone`;

const connectDB = async () => {
  return await mongoose.connect(uri, { family: 4 });
};

export default connectDB;