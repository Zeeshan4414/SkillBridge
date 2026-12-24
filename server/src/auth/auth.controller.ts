import { BadRequestException, Body, Controller, Post } from "@nestjs/common";
import { AuthService } from "./auth.service";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateCredentials(email: unknown, password: unknown) {
  const errors: string[] = [];
  if (typeof email !== "string" || !EMAIL_PATTERN.test(email.trim())) errors.push("email must be a valid email address");
  if (typeof password !== "string" || password.length === 0) errors.push("password must be a non-empty string");
  if (errors.length > 0) throw new BadRequestException(errors);
}

@Controller("auth")
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post("/register")
  register(@Body("name") name: string, @Body("email") email: string, @Body("password") password: string) {
    if (typeof name !== "string" || name.trim().length === 0) throw new BadRequestException(["name must be a non-empty string"]);
    validateCredentials(email, password);
    return this.authService.register(name, email, password);
  }

  @Post("/login")
  login(@Body("email") email: string, @Body("password") password: string) {
    validateCredentials(email, password);
    return this.authService.login(email, password);
  }
}
