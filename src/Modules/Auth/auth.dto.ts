// infer type from interface
//infer in Zod is used to extract the type from a schema so I can the interface type

export interface ISignupDTO {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
}

