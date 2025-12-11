import { ForbiddenException, Injectable, UnauthorizedException } from '@nestjs/common';
import { UsuarioService } from '../usuario/usuario.service';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private usuarioService: UsuarioService,
    private jwtService: JwtService,
    private config: ConfigService,
  ) {}

  async validateUser(email: string, password: string) {
    const usuario = await this.usuarioService.findByEmail(email);
    if (!usuario) throw new UnauthorizedException('Credenciales incorrectas');

    const isMatch = await bcrypt.compare(password, usuario.password);
    if (!isMatch) throw new UnauthorizedException('Credenciales incorrectas');

    // opcional: eliminar password antes de devolver
    // delete (usuario as any).password;
    return usuario;
  }

  async login(usuario: any) {
    const payload = { sub: usuario.id, email: usuario.email, rol: usuario.rolId };
    
    const accessSecret = this.config.get<string>('app.jwt.accessSecret') || 'default-access-secret';
    const accessExpiration = this.config.get<number>('app.jwt.accessExpiration');
    const refreshSecret = this.config.get<string>('app.jwt.refreshSecret') || 'default-refresh-secret';
    const refreshExpiration = this.config.get<number>('app.jwt.refreshExpiration'); 

    // Usar valores con defaults numéricos
    const accessExpiresIn = accessExpiration || 900;
    const refreshExpiresIn = refreshExpiration || 604800;

    const accessToken = this.jwtService.sign(payload, {
      secret: accessSecret,
      expiresIn: accessExpiresIn,
    });

    const refreshToken = this.jwtService.sign(payload, {
      secret: refreshSecret,
      expiresIn: refreshExpiresIn, // Ahora es number
    });

    // guardamos HASH del refresh token en BD
    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(refreshToken, salt);
    await this.usuarioService.setCurrentRefreshToken(hashed, usuario.id);

    return { accessToken, refreshToken, usuario };
  }

  async logout(userId: number) {
    await this.usuarioService.removeRefreshToken(userId);
    return { ok: true };
  }

 
  async refreshTokens(userId: number, refreshToken: string) {
    const user = await this.usuarioService.findOne(userId);
    if (!user || !user.currentHashedRefreshToken) throw new ForbiddenException('Access Denied');

    const matches = await bcrypt.compare(refreshToken, user.currentHashedRefreshToken);
    if (!matches) throw new ForbiddenException('Access Denied');

    // generar nuevos tokens
    const payload = { sub: user.id, email: user.email, rol: user.rolId };

    // Obtener valores con los tipos correctos
    const accessSecret = this.config.get<string>('app.jwt.accessSecret') || 'default-access-secret';
    const accessExpiration = this.config.get<number>('app.jwt.accessExpiration');
    const refreshSecret = this.config.get<string>('app.jwt.refreshSecret') || 'default-refresh-secret';
    const refreshExpiration = this.config.get<number>('app.jwt.refreshExpiration');

    // Usar valores con defaults numéricos
    const accessExpiresIn = accessExpiration || 900;
    const refreshExpiresIn = refreshExpiration || 604800;

    const accessToken = this.jwtService.sign(payload, {
      secret: accessSecret,
      expiresIn: accessExpiresIn,
    });

    const newRefreshToken = this.jwtService.sign(payload, {
      secret: refreshSecret,
      expiresIn: refreshExpiresIn,
    });

    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(newRefreshToken, salt);
    await this.usuarioService.setCurrentRefreshToken(hashed, user.id);

    return { accessToken, refreshToken: newRefreshToken };
  }
}
