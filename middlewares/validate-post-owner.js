'use strict'

import Post from '../src/post/post.model.js';

export const validatePostOwner = async (req, res, next) => {
    try {

        const { id } = req.params;
        const post = await Post.findById(id);

        if (!post) {
            return res.status(404).json({
                success: false,
                message: 'Publicación no encontrada'
            });
        }

        if (post.userId !== req.user.id) {
            return res.status(403).json({
                success: false,
                message: 'No tienes permiso para modificar esta publicación'
            });
        }

        req.post = post;
        next();

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'Error validando propietario',
            error: error.message
        });
    }
};