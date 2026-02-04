import express from "express";
import connectDB from "./database/DbConnection.js";
import dotenv from "dotenv";
import router from "./routes/noteRoute.js";
dotenv.config()


const app = express();
const PORT = 3000;


app.use(express.json());
app.use("/notes", router);
connectDB()
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:3000`);
});
