declare namespace NodeJS {
    export interface ProcessEnv {
        KEYCLOAK_ID: string
        NEXTAUTH_SECRET: string
        KEYCLOAK_ISSUER: string
    }
}