'use strict'

import Post from './post.model.js';

export const createPost = async (req, res) => {
    try {

        const post = await Post.create({
            ...req.body,
            userId: req.user.id
        });

        res.status(201).json({
            success: true,
            message: 'Publicación creada exitosamente',
            data: post
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Error al crear publicación',
            error: error.message
        });
    }
};

export const getPosts = async (req, res) => {
    try {

        const posts = await Post.find({ isActive: true })
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            data: posts
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al obtener publicaciones',
            error: error.message
        });
    }
};

export const getPostById = async (req, res) => {
    try {

        const post = await Post.findById(req.params.id);

        if (!post || !post.isActive) {
            return res.status(404).json({
                success: false,
                message: 'Publicación no encontrada'
            });
        }

        res.status(200).json({
            success: true,
            data: post
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al obtener publicación',
            error: error.message
        });
    }
};

export const updatePost = async (req, res) => {

    const updatedPost = await Post.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidators: true }
    );

    res.status(200).json({
        success: true,
        message: 'Publicación actualizada exitosamente',
        data: updatedPost
    });
};

export const deletePost = async (req, res) => {

    req.post.isActive = false;
    await req.post.save();

    res.status(200).json({
        success: true,
        message: 'Publicación eliminada exitosamente'
    });
};