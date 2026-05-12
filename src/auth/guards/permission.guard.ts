//AI-start
import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { PERMISSION_KEY } from '../decorators/require-permission.decorator';

@Injectable()
export class PermissionGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredPermission = this.reflector.getAllAndOverride<string>(
      PERMISSION_KEY,
      [context.getHandler(), context.getClass()],
    );

    // 接口没有标记权限则直接放行
    if (!requiredPermission) {
      return true;
    }

    const { user } = context.switchToHttp().getRequest();

    // 未登录（理论上 JwtAuthGuard 已拦截，兜底处理）
    if (!user) {
      throw new ForbiddenException('未登录，无法访问');
    }

    // 超级管理员直接放行（可根据实际业务调整）
    if (user.roleCode === 'super_admin') {
      return true;
    }

    const permissions: string[] = user.permissions || [];

    if (!permissions.includes(requiredPermission)) {
      throw new ForbiddenException(
        `暂无权限访问该资源，所需权限: ${requiredPermission}`,
      );
    }

    return true;
  }
}
//AI-end