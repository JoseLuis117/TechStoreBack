import { config } from 'dotenv';
import * as env from 'env-var';
config();
export const envs = {
    JWT_SECRET_KEY:env.get('JWT_SECRET_KEY').required().asString(),
    MAILER_SECRET_KEY:env.get('MAILER_SECRET_KEY').required().asString(),
    MAILER_EMAIL:env.get('MAILER_EMAIL').required().asEmailString(),
    MAILER_PASSWORD:env.get('MAILER_PASSWORD').required().asString(),
    MAILER_HOST:env.get('MAILER_HOST').required().asString(),
    MAILER_PORT:env.get('MAILER_PORT').required().asInt(),
    MAILER_SECURITY:env.get('MAILER_SECURITY').required().asString(),
    CONFIRMATION_DOMAIN:env.get('CONFIRMATION_DOMAIN').required().asString(),
    JWT_REFRESH_TOKEN:env.get('JWT_REFRESH_TOKEN').required().asString(),
    ACCESS_TOKEN_EXPIRES_IN:env.get('ACCESS_TOKEN_EXPIRES_IN').required().asString(),
    REFRESH_TOKEN_EXPIRES_IN:env.get('REFRESH_TOKEN_EXPIRES_IN').required().asString()
    /* PORT:env.get('PORT').required().asPortNumber(),
    MAILER_SECRET_KEY:env.get('MAILER_SECRET_KEY').required().asString(),
    MAILER_EMAIL:env.get('MAILER_EMAIL').required().asEmailString(),
    MAILER_PASSWORD:env.get('MAILER_PASSWORD').required().asString(),
    MAILER_HOST:env.get('MAILER_HOST').required().asString(),
    MAILER_PORT:env.get('MAILER_PORT').required().asInt(),
    MAILER_SECURITY:env.get('MAILER_SECURITY').required().asString(),
    NODE_ENV:env.get('NODE_ENV').required().asString(),
    JWT_SECRET_KEY:env.get('JWT_SECRET_KEY').required().asString(),
    CONFIRMATION_DOMAIN:env.get('CONFIRMATION_DOMAIN').required().asString() */
}