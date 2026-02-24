'use strict';

import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import 'dotenv/config';

import { dbConnection } from './db.js';
import { corsOptions } from './cors-configuration.js';
import { helmetConfiguration } from './helmet-configuration.js';

import { requestLimit } from '../middlewares/request-limit.js';
import { errorHandler } from '../middlewares/handle-error.js';

import postRoutes from '../src/post/post.routes.js';
import commentRoutes from '../src/comment/comment.routes.js';

const BASE_PATH = '/opiniones/v1';

const middlewares = (app) => {
    app.use(express.urlencoded({ extended: false, limit: '10mb' }));
    app.use(express.json({ limit: '10mb' }));
    app.use(cors(corsOptions));
    app.use(helmet(helmetConfiguration));
    app.use(requestLimit);
    app.use(morgan('dev'));
};

const routes = (app) => {

    app.use(`${BASE_PATH}/posts`, postRoutes);
    app.use(`${BASE_PATH}/comments`, commentRoutes);

    app.get(`${BASE_PATH}/health`, (req, res) => {
        res.status(200).json({
            success: true,
            status: 'Healthy',
            timestamp: new Date().toISOString(),
            service: 'Opiniones Service'
        });
    });

    // 🔹 404
    app.use((req, res) => {
        res.status(404).json({
            success: false,
            message: 'Endpoint no encontrado'
        });
    });
};

export const initServer = async () => {
    const app = express();
    const PORT = process.env.PORT || 3000;

    app.set('trust proxy', 1);

    try {
        await dbConnection();

        middlewares(app);
        routes(app);

        app.use(errorHandler);

        app.listen(PORT, () => {
            console.log(`Opiniones server running on port ${PORT}`);
            console.log(`Health check: http://localhost:${PORT}${BASE_PATH}/health`);
        });

    } catch (error) {
        console.error(`Error starting Opiniones Server: ${error.message}`);
        process.exit(1);
    }
};