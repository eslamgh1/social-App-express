import path from "node:path";
import express from "express";
import type { Express, Request, Response } from "express";
import { config } from "dotenv";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import type { RateLimitRequestHandler } from "express-rate-limit";
//Node.js path.resolve() prevents the app from getting "lost" if you run the code from a different folder.
config({path: path.resolve('config/.env.dev')});
import cors from "cors";
import authRouter  from "./Modules/Auth/auth.controller";
import { globalMiddleware } from "./Utils/response/error.response";

const limiter: RateLimitRequestHandler = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100 ,// limit each IP to 100 requests per windowMs
    message: 'Too many requests from this IP, please try again later'
});

export const bootstrap =(): void=>{
    const app:Express = express();
    const port:number= Number(process.env.PORT) || 5000;

    app.use(cors(), express.json(),helmet());//<==Global Middlewares
    app.use(limiter); //<==Rate Limiting Global Middleware 


    app.get('/users', (req : Request, res : Response) => {
        res.status(200).json({
            message: 'Hello Social App TS'
        });
    });
    
    app.use('/api/auth', authRouter );

    app.use(globalMiddleware);

    app.listen(port, () => console.log(`Example app listening on port ${port}`));
}