import dotenv from "dotenv";
// import postRouter from './routes/post.route.js'; // Correcto
import connectDB from "./config/dabase.js";
import app from "./app.js"; // 👈 IMPORTA el app que tiene las rutas

dotenv.config({
    path: './.env'
});



const startServer = async () => {
    try{
        await connectDB();

        app.on("error", (error) => {
            console.log("ERROR", error);
            throw error;
        });

        const PORT = process.env.PORT || 4000;
        app.listen(PORT, () => {
            // Usamos PORT aquí por si process.env.PORT no está definido
            console.log(`✅ Server is running on port : ${PORT}`);
        });
    }catch (error){
        console.log("MongoDB connection Failed !!", error);
    }
}

startServer();