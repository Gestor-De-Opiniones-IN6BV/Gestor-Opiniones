'use strict'

import mongoose from 'mongoose';

export const validateObjectId = (req, res, next) => {
    const { id, postId } = req.params;
    const value = id || postId;

    if (!mongoose.Types.ObjectId.isValid(value)) {
        return res.status(400).json({
            success: false,
            message: 'ID no válido'
        });
    }

    next();
};