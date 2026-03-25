import mongoose, { Schema } from "mongoose";
import bcrypt from "bcrypt";

const userSchema = new Schema(
    {
        username: {
            type: String,
            required: true,
            unique: true,
            lowercase:true,
            trim:true,
            minLength: 1,
            maxLength: 30
        },
        password: {
            type: String,
            required: true,
            minlength: 6,
            maxLength: 100
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase:true,
            trim:true,

        }
    },
    {
        timestamps: true
    }
)

// antes guardar el password se necesita encriptar

userSchema.pre("save", async function (next) {
    if (!this.isModified("password")) return next();
    try{
        this.password = await bcrypt.hash(this.password, 10);
       
    }catch (error){
        next(error);
    }
    
});

// comparar password
userSchema.methods.comparePassword = async function (password) {
    return await bcrypt.compare(password, this.password);
}

export const User = mongoose.model("User", userSchema)