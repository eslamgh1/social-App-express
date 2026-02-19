
import type { Request, Response } from "express";

import { BadRequestException } from "../../Utils/response/error.response";
import { signupSchema } from "./auth.validation";

class AuthenticationService {
//1- signup method
constructor(){}

    signup = async (req: Request, res: Response) : Promise<Response> => {
        // const { name, email, password }: ISignupDTO = req.body;
        // console.log(name, email, password);
    
        try {
            await signupSchema.body.parseAsync(req.body);

        } catch (error) {
          
            throw new BadRequestException('Invalid Request Data', {
                cause: JSON.parse(error as string)
            });
        }
        
        return res.status(201).json({
            message: 'User is created successfully'
        });     
    }
//############################################# Login Method #############################################
//2- login method
    login = (req: Request, res: Response) : Response => {
        return res.status(200).json({
            message: 'User is logged in successfully'
        });
    }
}


export  default new AuthenticationService();


// export const signup = (req: Request, res: Response) => {
//     res.status(201).json({
//         message: 'User is created successfully'
//     });
// }
// export const login = (req: Request, res: Response) => {
//     res.status(200).json({
//         message: 'User is logged in successfully'
//     });
// }
