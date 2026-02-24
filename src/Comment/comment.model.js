'use strict'

import mongoose from "mongoose";

const commentSchema = mongoose.Schema(
    {
        content: {
            type: String,
            required: true,
            trim: true,
            maxLength: 1000
        },
        userId: {
            type: String,
            required: true
        },
        postId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Post',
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

export default mongoose.model('Comment', commentSchema);