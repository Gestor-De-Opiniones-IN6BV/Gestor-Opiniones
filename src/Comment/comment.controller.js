'use strict'

import Comment from './comment.model.js';

export const createComment = async (req, res) => {
    try {

        const comment = await Comment.create({
            content: req.body.content,
            postId: req.body.postId,
            userId: req.user.id
        });

        res.status(201).json({
            success: true,
            message: 'Comentario creado exitosamente',
            data: comment
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Error al crear comentario',
            error: error.message
        });
    }
};

export const getCommentsByPost = async (req, res) => {
    try {

        const comments = await Comment.find({
            postId: req.params.postId,
            isActive: true
        }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            data: comments
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al obtener comentarios',
            error: error.message
        });
    }
};

export const updateComment = async (req, res) => {

    req.comment.content = req.body.content;
    await req.comment.save();

    res.status(200).json({
        success: true,
        message: 'Comentario actualizado exitosamente',
        data: req.comment
    });
};

export const deleteComment = async (req, res) => {

    req.comment.isActive = false;
    await req.comment.save();

    res.status(200).json({
        success: true,
        message: 'Comentario eliminado exitosamente'
    });
};