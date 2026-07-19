import express, { Express } from "express";
import mongoose from "mongoose";
import financialRecordRouter from "./routes/financial-records";
import cors from "cors";

const app: Express = express();
const port = process.env.PORT || 3001;

app.use(express.json());
app.use(cors());

const mongoURI: string = "mongodb://zohaibjt320:5vrDRmMJ2eVQz04T@ac-bz5vxty-shard-00-00.trfxrn8.mongodb.net:27017,ac-bz5vxty-shard-00-01.trfxrn8.mongodb.net:27017,ac-bz5vxty-shard-00-02.trfxrn8.mongodb.net:27017/financial-tracker?ssl=true&replicaSet=atlas-26k9lm-shard-0&authSource=admin&retryWrites=true&w=majority";


mongoose
  .connect(mongoURI)
  .then(() => console.log("CONNECTED TO MONGODB!"))
  .catch((err) => console.error("Failed to Connect to MongoDB:", err));

app.use("/financial-records", financialRecordRouter);

app.listen(port, () => {
  console.log(`Server Running on Port ${port}`);
});
