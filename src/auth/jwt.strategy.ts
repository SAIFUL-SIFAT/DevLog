// 1. Import the necessary decorators and classes from @nestjs/passport, @nestjs/common, and passport-jwt
import { Strategy } from "passport-jwt";

// 2. Import the PassportStrategy class from @nestjs/passport and Strategy class from passport-jwt
import { PassportStrategy } from "@nestjs/passport";

// 3. Create a class called JwtStrategy that extends PassportStrategy(Strategy)

// 4. Add @Injectable() decorator above the class
import { Injectable } from "@nestjs/common";
import { ExtractJwt } from "passport-jwt";
import { ConfigService } from "@nestjs/config";
// 5. In the constructor, call super() with a configuration object that contains:
//    - jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken() - tells Passport to look for token in Bearer header
//    - ignoreExpiration: false - ensures expired tokens are rejected
//    - secretOrKey: process.env.JWT_SECRET - uses your secret to verify the token signature


type JwtPayload = {
    sub: string;
    email: string;
    name: string;
}


@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
    constructor(private configService: ConfigService) {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: configService.get<string>('JWT_SECRET') || '',
        })
    }

    // 6. Define the validate() method that receives the decoded payload (containing sub, email, etc.)
    async validate(payload: JwtPayload) {
        // 7. Inside validate(), return an object with the user data you want attached to req.user (like { id: payload.sub, email: payload.email })
        return { id: payload.sub, email: payload.email, name: payload.name };
    }

}

// 8. Export the class so it can be used elsewhere