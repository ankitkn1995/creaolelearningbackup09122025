import {
  Body,
  Controller,
  Post,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { UserDTO } from 'src/dto/crud/user.dto';
import { DtoErrorPipe } from 'src/shared/pipes/DtoErrorPipe';

@Controller('user')
export class CrudController {
  @UsePipes(new DtoErrorPipe())
  @Post('new')
  signupNewUser(@Body() newUser: UserDTO) {
    console.log(newUser);
    return 'user created';
  }
}
