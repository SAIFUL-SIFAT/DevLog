
// 1. Import AuthGuard from @nestjs/passport
// 2. Import Injectable from @nestjs/common
// 3. Create a class called JwtAuthGuard that extends AuthGuard('jwt')
// 4. Add @Injectable() decorator above the class
// 5. Make sure the class is empty (it inherits everything from AuthGuard)
// 6. Export the class so it can be used in controllers
// 7. That's it! This guard will now protect routes by checking for a valid JWT token

import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') { }