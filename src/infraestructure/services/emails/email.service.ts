import nodemailer, { Transporter } from 'nodemailer';
import jwt from 'jsonwebtoken';
import { envs } from '../../../plugins/envs';
import { JwtService } from '../jwt.service';


interface EmailProps {
    email: string,
    subject: string,
    username: string
}

export class EmailService {
    public transporter: Transporter;
    constructor() {
        this.transporter = nodemailer.createTransport({
            host: envs.MAILER_HOST,
            port: envs.MAILER_PORT,
            secure: false,
            auth: {
                user: envs.MAILER_EMAIL,
                pass: envs.MAILER_SECRET_KEY
            }
        })
    }
    private jwtService: JwtService = new JwtService();
    //exp://confirm?token=${encodeURIComponent(token)}
    sendConfirmationEmail = async (emailProps: EmailProps, id: number, endpoint:string): Promise<void> => {
        const { email, subject, username } = emailProps;
        const token = this.jwtService.generateToken({ id });
        const mesage = await this.transporter.sendMail({
            from: `TechStore 💻🛒 <${envs.MAILER_EMAIL}>`,
            to: email,
            subject: subject,
            html: `  <!doctype html>
                        <html>
                        <head>
                            <meta charset="utf-8">
                            <style>
                                body {
                                    font-family: Arial, sans-serif;
                                    margin: 0;
                                    padding: 0;
                                    background-color: #f4f4f4;
                                }
                                .container {
                                    width: 100%;
                                    max-width: 600px;
                                    margin: 0 auto;
                                    background-color: #ffffff;
                                    padding: 20px;
                                    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
                                    border-radius: 8px;
                                }
                                h1 {
                                    color: #333333;
                                    font-size: 24px;
                                    margin-bottom: 10px;
                                }
                                h2 {
                                    color: #555555;
                                    font-size: 18px;
                                    margin-top: 0;
                                    margin-bottom: 20px;
                                }
                                p {
                                    color: #666666;
                                    font-size: 14px;
                                    line-height: 1.5;
                                    margin-bottom: 20px;
                                }
                                a {
                                    color: #ffffff;
                                    border:1px solid #007bff;
                                    text-decoration: none;
                                    padding: 10px 20px;
                                    border-radius: 5px;
                                    font-size: 16px;
                                    display: inline-block;
                                    font-weight: bold;
                                }
                                a:hover{
                                    background-color:#007bff;
                                    color:#fff;
                                }
                                .footer {
                                    font-size: 12px;
                                    color: #999999;
                                    text-align: center;
                                    margin-top: 20px;
                                }
                            </style>
                        </head>
                        <body>
                            <div class="container">
                                <h1>Hola ${username}, bienvenido a TechStore.</h1>
                                <h2>Para poder continuar, solo debes confirmar tu correo electrónico dando clic en el siguiente enlace :)</h2>
                                <p>Haz clic en el botón a continuación para confirmar tu dirección de correo electrónico:</p>
                                <a href='${envs.CONFIRMATION_DOMAIN}/auth/login?token=${encodeURIComponent(token)}&url=${encodeURIComponent(endpoint)}'>Confirmar Correo</a>
                                <div class="footer">
                                    <p>Si no solicitaste este correo, por favor ignóralo.</p>
                                    <p>© ${new Date().getFullYear()} CandyCrave. Todos los derechos reservados.</p>
                                </div>
                            </div>
                        </body>
                        </html>
                    `
        })
    }
    verifyEmail = async ({ token }: { token: string }): Promise<void> => {

    }
}