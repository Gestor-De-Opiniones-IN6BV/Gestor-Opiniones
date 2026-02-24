'use strict'

export const validateCreateComment = (req, res, next) => {

    const { content, postId } = req.body;

    if (!content || !postId) {
        return res.status(400).json({
            success: false,
            message: 'Contenido y postId son requeridos'
        });
    }

    next();
};