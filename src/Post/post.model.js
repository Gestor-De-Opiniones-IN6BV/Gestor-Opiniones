'use strict'

import mongoose from "mongoose";

const postSchema = mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'El título es requerido'],
            trim: true,
            maxLength: [150, 'El título no puede exceder 150 caracteres']
        },
        category: {
            type: String,
            required: [true, 'La categoría es requerida'],
            trim: true,
            maxLength: [100, 'La categoría no puede exceder 100 caracteres']
        },
        content: {
            type: String,
            required: [true, 'El contenido es requerido'],
            trim: true,
            maxLength: [2000, 'El contenido no puede exceder 2000 caracteres']
        },
        userId: {
            type: String,
            required: true
        },
        isActive: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true,
        versionKey: false
    }
);

postSchema.index({ isActive: 1 });
postSchema.index({ category: 1 });

export default mongoose.model('Post', postSchema);