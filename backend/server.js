import express from "express";
import cors from "cors";
import productsRoute from "./routes/products.js";
import ordersRoute from "./routes/orders.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/products", productsRoute);
app.use("/orders", ordersRoute);

app.listen(5000, () => console.log("Backend running on http://localhost:5000"));
