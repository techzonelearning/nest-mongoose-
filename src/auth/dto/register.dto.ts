import { IsEmail, IsNotEmpty, IsString, IsStrongPassword } from "class-validator"

export class RegisterDto{
    @IsString()
    @IsNotEmpty()
    name!: string
    
    @IsEmail()
    @IsString()
    @IsNotEmpty()
    email!: string
    
    @IsStrongPassword()
    @IsString()
    @IsNotEmpty()
    password!: string
}

export class LoginDto{    
    @IsEmail()
    @IsString()
    @IsNotEmpty()
    email!: string
    
    @IsStrongPassword()
    @IsString()
    @IsNotEmpty()
    password!: string
}

export class userOtp{
    @IsEmail()
    @IsString()
    @IsNotEmpty()
    email!: string

    @IsString()
    otp!: string
}