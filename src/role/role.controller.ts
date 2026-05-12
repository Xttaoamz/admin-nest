//AI-start
import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Version,
  UseGuards,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiParam,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { RoleService } from './role.service';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { AssignMenusDto } from './dto/assign-menus.dto';
import { Role } from './entities/role.entity';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RequirePermission } from '../auth/decorators/require-permission.decorator';
import { PermissionGuard } from '../auth/guards/permission.guard';

@ApiTags('角色管理')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PermissionGuard)
@Controller('roles')
export class RoleController {
  constructor(private readonly roleService: RoleService) {}

  @Version('1')
  @Post()
  @RequirePermission('role:create')
  @ApiOperation({ summary: '创建角色' })
  create(@Body() createRoleDto: CreateRoleDto): Promise<Role> {
    return this.roleService.create(createRoleDto);
  }

  @Version('1')
  @Get()
  @RequirePermission('role:list')
  @ApiOperation({ summary: '获取所有角色' })
  findAll(): Promise<Role[]> {
    return this.roleService.findAll();
  }

  @Version('1')
  @Get(':id')
  @RequirePermission('role:detail')
  @ApiOperation({ summary: '根据 ID 获取角色' })
  @ApiParam({ name: 'id', description: '角色 ID' })
  findOne(@Param('id') id: string): Promise<Role> {
    return this.roleService.findOne(id);
  }

  @Version('1')
  @Patch(':id')
  @RequirePermission('role:update')
  @ApiOperation({ summary: '更新角色' })
  @ApiParam({ name: 'id', description: '角色 ID' })
  update(
    @Param('id') id: string,
    @Body() updateRoleDto: UpdateRoleDto,
  ): Promise<Role> {
    return this.roleService.update(id, updateRoleDto);
  }

  @Version('1')
  @Post(':id/menus')
  @RequirePermission('role:assignMenus')
  @ApiOperation({ summary: '为角色分配菜单权限' })
  @ApiParam({ name: 'id', description: '角色 ID' })
  assignMenus(
    @Param('id') id: string,
    @Body() dto: AssignMenusDto,
  ): Promise<Role> {
    return this.roleService.assignMenus(id, dto);
  }

  @Version('1')
  @Delete(':id')
  @RequirePermission('role:delete')
  @ApiOperation({ summary: '删除角色' })
  @ApiParam({ name: 'id', description: '角色 ID' })
  remove(@Param('id') id: string): Promise<void> {
    return this.roleService.remove(id);
  }
}
//AI-end