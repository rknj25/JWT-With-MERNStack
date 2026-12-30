import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { dbConnect } from './config/db.js';
import userAuth from './routes/userAuth.js';

dotenv.config();

const app=express();
const port = process.env.PORT || 9999;


app.use(cors());
app.use(express.json());
dbConnect();
app.use('/api',userAuth)


app.listen(port,()=>{
    console.log(`server started at:-${port}`);
    
})