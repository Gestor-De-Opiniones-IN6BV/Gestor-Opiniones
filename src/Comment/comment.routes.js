'use strict'

import { Router } from 'express';

import {
    createComment,
    getCommentsByPost,
    updateComment,
    deleteComment
} from './comment.controller.js';

import { validateJWT } from '../../middlewares/validate-JWT.js';
import { validateCreateComment } from '../../middlewares/comment-validators.js';
import { validateObjectId } from '../../middlewares/validate-objectId.js';
import { validateCommentOwner } from '../../middlewares/validate-comment-owner.js';

const router = Router();

router.post(
    '/create',
    validateJWT,
    validateCreateComment,
    createComment
);

router.get(
    '/post/:postId',
    validateObjectId,
    getCommentsByPost
);

router.put(
    '/update/:id',
    validateJWT,
    validateObjectId,
    validateCommentOwner,
    updateComment
);

router.delete(
    '/delete/:id',
    validateJWT,
    validateObjectId,
    validateCommentOwner,
    deleteComment
);

export default router;