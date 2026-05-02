import express from "express"
import cors from 'cors'
import 'dotenv/config'
import dns from "node:dns";

// Force Google DNS inside the application to bypass ISP blocks
dns.setServers(['8.8.8.8', '8.8.4.4']);
dns.setDefaultResultOrder('ipv4first');

import connectDB from "./config/mongodb.js"
import connectCloudinary from "./config/cloudinary.js"
import userRouter from "./routes/userRoute.js"
import doctorRouter from "./routes/doctorRoute.js"
import adminRouter from "./routes/adminRoute.js"
import appointmentRoutes from "./routes/appointmentRoutes.js"; 

// app config
const app = express()
const port = process.env.PORT || 4000
connectDB()
connectCloudinary()

// middlewares
app.use(express.json())
app.use(cors())

app.use((req, res, next) => {
  req.lang = req.headers['accept-language'] || 'en';
  next();
});

// api endpoints
app.use("/api/user", userRouter)
app.use("/api/admin", adminRouter)
app.use("/api/doctor", doctorRouter)

// ✅ ADD THIS LINE ONLY (safe, won't crash anything)
app.use("/api/appointment", appointmentRoutes);

app.get("/", (req, res) => {
  res.send("API Working")
});

app.listen(port, () => console.log(`Server started on PORT:${port}`))