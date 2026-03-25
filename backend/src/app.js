import express from "express";

const app = express();

app.use(express.json());

//importando Routes

import userRouter from './routes/user.route.js';
// import postRouter from './routes/post.route.js';

// declarmos Routes
app.use("/api/v1/users", userRouter);
// app.use("/api/v1/posts", postRouter);

// ejemplo de route: http://localhost:4000/users/register
export default app;