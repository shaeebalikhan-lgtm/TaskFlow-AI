// import { success } from "zod";
import { loginSchema, registerSchema, UpdatePassword } from "../validators/authValidator.js";
import User from "../models/User.model.js";
import { generateToken } from "../utils/utils.js";

const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: "/",
};

// Register 

export const register = async (req, res) => {

    try {
        const result = registerSchema.safeParse(req.body);
        //console.log("Result:", result);(success,data)
        if (!result.success) {
            return res.status(400).json({
                success: false,
                message: "Validation failed",
                errors: result.error.flatten().fieldErrors,
            })
        }

        const { name, email, password } = result.data
        const existingUser = await User.findOne({ email });
        //console.log("Existing User:", existingUser)
        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "email is already registered"
            })
        }
        const user = await User.create({
            name,
            email,
            password,
        })
        console.log("Register User:", user)
        const token = await generateToken(user._id);
        res.cookie("token", token, cookieOptions)

        return res.status(201).json({
            success: true,
            message: "Registration successful.",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
            },
        })

    } catch (error) {

        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Email is already registered.",
            });
        }
        console.error("Registration error:", error);

        return res.status(500).json({
            success: false,
            message: "Registration failed.",
        });
    }
}

// LOGIN
export const login = async (req, res) => {

    try {
        const result = loginSchema.safeParse(req.body);

        if (!result.success) {
            return res.status(400).json({
                success: false,
                message: "Validation failed",
                errors: result.error.flatten().fieldErrors,
            })
        }

        const { email, password } = result.data
        const user = await User.findOne({ email }).select("+password")
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            })
        }

        const isMatch = await user.comparePassword(password)
        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            })
        }

        const token = await generateToken(user._id);

        res.cookie("token", token, cookieOptions)

        return res.status(201).json({
            success: true,
            message: "Login successful.",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
            },
        })

    } catch (error) {

        console.error("Login error:", error);

        return res.status(500).json({
            success: false,
            message: "Login failed.",
        });
    }
}


// CURRENT USER

export const getMe = async (req, res) => {
    return res.status(200).json({
        success: true,
        user: {
            id: req.user._id,
            email: req.user.email,
            name: req.user.name
        }
    })
}

//LOGOUT USER 

export const logout = async (req, res) => {
    res.clearCookie("token", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
        path: "/",
    });

    return res.status(200).json({
        success: true,
        message: "Logged out successfully.",
    });
}

// UPDATE PASSWORD
export const updatePassword = async (req, res, next) => {
    try {
        const { currentPassword, newPassword } = UpdatePassword.parse(req.body);
        const userId = req.user._id;

        const user = await User.findById(userId).select("+password");
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        const isMatch = await user.comparePassword(currentPassword);
        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Current password is incorrect",
            });
        }

        // Use save() so Mongoose pre("save") hook hashes the new password
        user.password = newPassword;
        //user.passwordChangedAt = Date.now(); // optional, to invalidate old JWTs
        await user.save();

        res.clearCookie("token", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
            path: "/",
        });

        return res.status(200).json({
            success: true,
            message: "Password updated. Please log in again.",
        });
    } catch (error) {
        next(error);
    }
};