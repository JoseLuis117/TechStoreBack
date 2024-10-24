import express, { ErrorRequestHandler, Router } from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { envs } from '../plugins/envs';
export class Server {
    private port = 3000;
    private app = express();
    constructor() {
        this.app.use(cookieParser());
        this.app.use(cors({
            origin: envs.CONFIRMATION_DOMAIN,
            methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
            allowedHeaders: ['Content-Type', 'Authorization'],
            credentials: true
        }));
    }
    public run(): void {
        this.app.listen(this.port, () => {
            console.log("Listen in port ", this.port);
        })
    }
    public addExpresJson() {
        this.app.use(express.json());
    }
    public addRoutes(routes: Router[]) {
        routes.forEach(route => {
            this.app.use(route);
        })
    }
    public addMiddlewares(handlers: ErrorRequestHandler[]) {
        handlers.map((handler) => {
            this.app.use(handler);
        })
    }
}