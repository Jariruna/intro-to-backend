import { User } from "../models/user.models.js";

const registerUser = async (req, res) => {
    try{
        const { username, email, password } = req.body;

        //validacion basica
        if (!username || !email || !password){
            return res.status(400).json({ message: "Todos los campos son requeridos!"})
        }

        //chequear si el usuario existe
        const existing = await User.findOne({ email: email.toLowerCase()});
        if(existing) {
            return res.status(400).json({ message: "El usuario existe!" });
        }

        // Crear Usuario
        const user = await User.create({
            username,
            email: email.toLowerCase(),
            password,
            loggedIn: false,
        });

        res.status(201).json ({ message: "Usuario Registrado",
        user: {id: user._id, email: user.email, username: user.username }
        });
    }catch (error){
        res.status(500).json({ message: "Error interno del servidor", error: error.message});
    }
};

const logginUser = async (req, res) => {
    try {
        // chekeando si el usuario existe
        const { email, password } = req.body;

        const user = await User.findOne({
            email: email.toLowerCase()
        });

        if(!user) return res.status(400).json({
            message: "Usuario no encontrado"
        });

        // compare password
        const isMatch = await user.comparePassword(password);
        if(!isMatch) return res.status(400).json({
            message: "Credenciales Invalidas"
        })

        res.status(200).json({
            message: "Usuario Logeado en",
            user: {
                id: user._id,
                email: user.email,
                username: user.username
            }
        })
    }catch (error){
        res.status(500).json({
            message: "error interno del servidor"
        })
    }
}

export {
    registerUser,
    logginUser
};