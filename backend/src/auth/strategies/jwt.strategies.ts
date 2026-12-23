import { Injectable, UnauthorizedException } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { Strategy } from "passport-local";
import { AuthService } from "../auth.service";

import { JWT_SECRET } from "../../config/jwt-secret";

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy){
    constructor(private authService: AuthService){
        super({

        });
    }

    async validate(payload: {sub:string; username: string}){
        return{userId: payload.sub, username: payload.username};
    }
}