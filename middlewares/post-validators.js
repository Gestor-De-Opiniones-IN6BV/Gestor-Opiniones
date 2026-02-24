'use strict'

export const validateCreatePost = (req, res, next) => {

    const { title, category, content } = req.body;

    if (!title || !category || !content) {
        return res.status(400).json({
            success: false,
            message: 'Título, categoría y contenido son requeridos'
        });
    }

    next();
};