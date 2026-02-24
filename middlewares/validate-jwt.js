import jwt from 'jsonwebtoken';

export const validateJWT = (req, res, next) => {
    const secret = process.env.JWT_SECRET;

    if (!secret) {
        console.error('JWT_SECRET no está definido en las variables de entorno');
        return res.status(500).json({
            success: false,
            message: 'Error interno del servidor'
        });
    }

    const token =
        req.header('x-token') ||
        req.header('Authorization')?.replace('Bearer ', '');

    if (!token) {
        return res.status(401).json({
            success: false,
            message: 'No se proporcionó un token'
        });
    }

    try {
        const decoded = jwt.verify(token, secret, {
        issuer: process.env.JWT_ISSUER,
        audience: process.env.JWT_AUDIENCE
    });

        req.user = {
            id: decoded.sub || decoded.id
        };

        next();
    } catch (error) {
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({
                success: false,
                message: 'El token ha expirado'
            });
        }

        return res.status(401).json({
            success: false,
            message: 'Token inválido'
        });
    }
};