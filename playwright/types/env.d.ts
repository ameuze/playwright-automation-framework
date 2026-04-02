export {};

declare global {
    namespace NodeJS {
        interface ProcessEnv {
            SUCCESSFUL_USERNAME: string;
            SUCCESSFUL_PASSWORD: string;
        }
    }
}