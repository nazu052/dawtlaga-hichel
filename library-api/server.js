import express from "express";

import booksRouter from "./routes/books.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();
const PORT = 5000;

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Library REST API is running!");
});

app.use("/api/v1/books", booksRouter);

// Буруу endpoint
app.use((req, res, next) => {
    const error = new Error("Route not found");
    error.status = 404;
    next(error);
});

// Error middleware
app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});