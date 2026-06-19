import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const register = async (req, res) => {
    try {
        const { email, password } = req.body; //recibe la informacion

        const userExists = await prisma.user.findUnique({
            where: { email }
        });

        if (userExists) {
            return res.status(400).json({ message: "El usuario ya existe" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await prisma.user.create({
            data: {
                email,
                password: hashedPassword
            }
        });

        res.status(201).json({
            message: "Usuario creado exitosamente",
            user: { id: user.id, email: user.email }
        });

    } catch (error) {
        res.status(500).json({ message: "Error en el servidor", error });
    }
};

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await prisma.user.findUnique({
            where: { email }
        });

        if (!user) {
            return res.status(404).json({ message: "Usuario no encontrado" });
        }

        const validPassword = await bcrypt.compare(password, user.password);

        if (!validPassword) {
            return res.status(401).json({ message: "Contraseña incorrecta" });
        }

        const token = jwt.sign(
            { id: user.id, email: user.email },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );

        res.json({ message: "Login exitoso", token });

    } catch (error) {
        res.status(500).json({ message: "Error en el servidor", error });
    }
};

export const profile = async (req, res) => { //Solo devuelve los datos del usuario que el middleware isAuth puso en req.user
    res.json({
        message: "Ruta privada",
        user: req.user
    });
};