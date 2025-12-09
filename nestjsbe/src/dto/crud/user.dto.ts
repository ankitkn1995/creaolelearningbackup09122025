import { IsEmail, IsEmpty, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class UserDTO {
  @IsString()
  firstName: string;
  @IsOptional()
  @IsString()
  middleName: string;

  @IsString()
  surName: string;

  @IsString()
  @IsEmail()
  email: string;

  @IsString()
  mobileNumber: string;

  createdAt:Date
  updatedAt:Date
  deletedAt:Date
}
