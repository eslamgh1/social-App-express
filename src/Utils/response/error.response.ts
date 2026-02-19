import type { NextFunction, Request, Response } from "express";


// to add properties "statusCode" to the error object we use interface.
// we couldn't use logic inside the object created by the class.
// we couldnot use new keyword to create object from the class.
export interface IError extends Error {
    statusCode: number;

}

export class ApplicationException extends Error {
    //special method that runs automatically the moment you type new
    constructor(
        message: string, // error message
        public statusCode: number, // status code
        options?: ErrorOptions // cause
    ) {

        // Pass message and options (like 'cause') to the base Error class
        super(message, options);

        // Ensure the name property reflects the class name (ApplicationException)
        this.name = this.constructor.name;
        Error.captureStackTrace(this, this.constructor); // to capture the stack trace

    }
}

export class BadRequestException extends ApplicationException {
    constructor(
        message: string,
        options?: ErrorOptions){

        super(message, 400, options);
        this.name = this.constructor.name;
        Error.captureStackTrace(this, this.constructor); // to capture the stack trace

    }
} 
export class NotFoundException extends ApplicationException {
    constructor(
        message: string,
        options?: ErrorOptions){

        super(message, 404, options);
        this.name = this.constructor.name;
        Error.captureStackTrace(this, this.constructor); // to capture the stack trace
    }
} 


export const globalMiddleware = (
    err: IError, // to add status code
    req: Request, // to catch the request
    res: Response, // to catch the response
    next: NextFunction) => {
        // print error message
    //res.status:  print error message as json
    res.status(err.statusCode || 500).json({
        message: err.message || 'Internal Server Error',
        stack: process.env.MODE === 'DEV' ? err.stack : 'Something went wrong',
        cause: err.cause

    });
}  