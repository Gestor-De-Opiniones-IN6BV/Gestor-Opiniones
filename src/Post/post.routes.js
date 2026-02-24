'use strict'

import { Router } from 'express';

import {
    createPost,
    getPosts,
    getPostById,
    updatePost,
    deletePost
} from './post.controller.js';

import { validateJWT } from '../../middlewares/validate-JWT.js';
import { validateCreatePost } from '../../middlewares/post-validators.js';
import { validateObjectId } from '../../middlewares/validate-objectId.js';
import { validatePostOwner } from '../../middlewares/validate-post-owner.js';

const router = Router();

router.post(
    '/create',
    validateJWT,
    validateCreatePost,
    createPost
);

router.get('/get', getPosts);

router.get(
    '/:id',
    validateObjectId,
    getPostById
);

router.put(
    '/update/:id',
    validateJWT,
    validateObjectId,
    validatePostOwner,
    updatePost
);

router.delete(
    '/delete/:id',
    validateJWT,
    validateObjectId,
    validatePostOwner,
    deletePost
);

export default router;