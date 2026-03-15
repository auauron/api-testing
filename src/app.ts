import express, { Application } from "express";
import cors from 'cors';
import cartRoutes from "./routes/cart";

const app: Application = express();

app.use(express.json())
.use(cors())

//  ROUTES
app.use('/api/cart', cartRoutes)

export default app