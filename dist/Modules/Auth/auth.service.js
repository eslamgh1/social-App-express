"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const error_response_1 = require("../../Utils/response/error.response");
const auth_validation_1 = require("./auth.validation");
class AuthenticationService {
    constructor() { }
    signup = async (req, res) => {
        try {
            await auth_validation_1.signupSchema.body.parseAsync(req.body);
        }
        catch (error) {
            throw new error_response_1.BadRequestException('Invalid Request Data', {
                cause: JSON.parse(error)
            });
        }
        return res.status(201).json({
            message: 'User is created successfully'
        });
    };
    login = (req, res) => {
        return res.status(200).json({
            message: 'User is logged in successfully'
        });
    };
}
exports.default = new AuthenticationService();
