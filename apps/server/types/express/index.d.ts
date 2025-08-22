
declare global {
    namespace Express {
        interface Request {
            user?: {
                id: number;
                name: string;
                email: string;
            };
        }
    }
}

export {};  // this is super important to make changes take effect in the global namespace