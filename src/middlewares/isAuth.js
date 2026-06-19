import jwt from "jsonwebtoken";

const isAuth = (req, res, next) => {
    try {
        const authHeader = req.headers["authorization"];

        if (!authHeader) {
            return res.status(401).json({ message: "No se proporcionó token" });
        }

        const token = authHeader.split(" ")[1];

        if (!token) {
            return res.status(401).json({ message: "Formato de token inválido" });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = decoded;

        next(); // Permite que la peticion continue sin detenerse en esta parte

    } catch (error) {
        return res.status(401).json({ message: "Token inválido o expirado" });
    }
};

export default isAuth;