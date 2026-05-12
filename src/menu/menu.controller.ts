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
import { ApiTags, ApiOperation, ApiParam, ApiBearerAuth } from '@nestjs/swagger';
import { MenuService } from './menu.service';
import { CreateMenuDto } from './dto/create-menu.dto';
import { UpdateMenuDto } from './dto/update-menu.dto';
import { Menu } from './entities/menu.entity';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RequirePermission } from '../auth/decorators/require-permission.decorator';
import { PermissionGuard } from '../auth/guards/permission.guard';

@ApiTags('菜单管理')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PermissionGuard)
@Controller('menus')
export class MenuController {
  constructor(private readonly menuService: MenuService) {}

  @Version('1')
  @Post()
  @RequirePermission('menu:create')
  @ApiOperation({ summary: '创建菜单' })
  create(@Body() createMenuDto: CreateMenuDto): Promise<Menu> {
    return this.menuService.create(createMenuDto);
  }

  @Version('1')
  @Get()
  @RequirePermission('menu:list')
  @ApiOperation({ summary: '获取所有菜单' })
  findAll(): Promise<Menu[]> {
    return this.menuService.findAll();
  }

  @Version('1')
  @Get('tree')
  @RequirePermission('menu:list')
  @ApiOperation({ summary: '获取菜单树' })
  findTree(): Promise<Menu[]> {
    return this.menuService.findTree();
  }

  @Version('1')
  @Get(':id')
  @RequirePermission('menu:detail')
  @ApiOperation({ summary: '根据 ID 获取菜单' })
  @ApiParam({ name: 'id', description: '菜单 ID' })
  findOne(@Param('id') id: string): Promise<Menu> {
    return this.menuService.findOne(id);
  }

  @Version('1')
  @Patch(':id')
  @RequirePermission('menu:update')
  @ApiOperation({ summary: '更新菜单' })
  @ApiParam({ name: 'id', description: '菜单 ID' })
  update(
    @Param('id') id: string,
    @Body() updateMenuDto: UpdateMenuDto,
  ): Promise<Menu> {
    return this.menuService.update(id, updateMenuDto);
  }

  @Version('1')
  @Delete(':id')
  @RequirePermission('menu:delete')
  @ApiOperation({ summary: '删除菜单' })
  @ApiParam({ name: 'id', description: '菜单 ID' })
  remove(@Param('id') id: string): Promise<void> {
    return this.menuService.remove(id);
  }
}
//AI-end