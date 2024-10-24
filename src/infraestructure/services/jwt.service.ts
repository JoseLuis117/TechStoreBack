import jwt from 'jsonwebtoken'
import { envs } from '../../plugins/envs'
import { CustomerEntity } from '../../domain/entities/customer.entity';
export interface accessTokenPayload {
    id: number;
    email: string;
    role: string;
    exp: number;
}
export class JwtService {
    public generateToken({ id }: { id: number }): string {
        return jwt.sign({ id }, envs.JWT_SECRET_KEY, { expiresIn: envs.ACCESS_TOKEN_EXPIRES_IN })
    }

    public decodeToken({ token }: { token: string }): jwt.JwtPayload | null {
        const jwtVerify = jwt.verify(token, envs.JWT_SECRET_KEY);

        if (!jwtVerify) return null;

        const decodedToken = jwt.decode(token);

        // Verificar si el token decodificado es de tipo JwtPayload (objeto) y no un string
        if (typeof decodedToken === 'object' && decodedToken !== null) {
            return decodedToken as jwt.JwtPayload;
        }

        return null;  // Devuelve null si no es un objeto
    }

    public generateAccesToken({ user_data }: { user_data: accessTokenPayload }) {
        return jwt.sign({ user_data }, envs.JWT_SECRET_KEY, { expiresIn: envs.ACCESS_TOKEN_EXPIRES_IN });
    }
    public generateRefreshToken({ user_id, role_id }: { user_id: number, role_id: number }) {
        return jwt.sign({ user_id, role_id }, envs.JWT_SECRET_KEY, { expiresIn: envs.ACCESS_TOKEN_EXPIRES_IN });
    }

    /*     public decodePayloadCustomer({token}:{token:string}){
            const jwtVerify = jwt.verify(token, envs.JWT_SECRET_KEY);
            const payload = jwt.decode(token)
            if(payload){
                console.log(payload.);
            }
        } */
}