"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.bootstrap = void 0;
const node_path_1 = __importDefault(require("node:path"));
const express_1 = __importDefault(require("express"));
const dotenv_1 = require("dotenv");
const helmet_1 = __importDefault(require("helmet"));
const express_rate_limit_1 = __importDefault(require("express-rate-limit"));
(0, dotenv_1.config)({ path: node_path_1.default.resolve('config/.env.dev') });
const cors_1 = __importDefault(require("cors"));
const auth_controller_1 = __importDefault(require("./Modules/Auth/auth.controller"));
const error_response_1 = require("./Utils/response/error.response");
const limiter = (0, express_rate_limit_1.default)({
    windowMs: 15 * 60 * 1000,
    max: 100,
    message: 'Too many requests from this IP, please try again later'
});
const bootstrap = () => {
    const app = (0, express_1.default)();
    const port = Number(process.env.PORT) || 5000;
    app.use((0, cors_1.default)(), express_1.default.json(), (0, helmet_1.default)());
    app.use(limiter);
    app.get('/users', (req, res) => {
        res.status(200).json({
            message: 'Hello Social App TS'
        });
    });
    app.use('/api/auth', auth_controller_1.default);
    app.use(error_response_1.globalMiddleware);
    app.listen(port, () => console.log(`Example app listening on port ${port}`));
};
exports.bootstrap = bootstrap;
