'use strict'

import Comment from '../src/comment/comment.model.js';

export const validateCommentOwner = async (req, res, next) => {
    try {

        const { id } = req.params;
        const comment = await Comment.findById(id);

        if (!comment) {
            return res.status(404).json({
                success: false,
                message: 'Comentario no encontrado'
            });
        }

        if (comment.userId !== req.user.id) {
            return res.status(403).json({
                success: false,
                message: 'No tienes permiso para modificar este comentario'
            });
        }

        req.comment = comment;
        next();

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'Error validando propietario',
            error: error.message
        });
    }
};