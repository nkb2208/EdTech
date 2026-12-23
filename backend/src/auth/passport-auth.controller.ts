import { Controller, HttpCode, HttpStatus, NotImplementedException, Post ,Body, Get, UseGuards, Request} from '@nestjs/common';
import { AuthService } from './auth.service';
import { PassportLocalGuard } from './guards/passport-local.guards';

@Controller('auth-v2')
export class PassportAuthController {
    constructor(private authService: AuthService){}


    @HttpCode(HttpStatus.OK)
    @Post('login')
    @UseGuards(PassportLocalGuard)
    login(@Request() request:any){
        return this.authService.signIn(request.user);
    }

    @Get('me')
    getUserInfor(){
        throw new NotImplementedException();
    }
}
