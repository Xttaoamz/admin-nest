//AI-start
import { ApiProperty } from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsOptional,
  IsString,
  IsInt,
  Min,
  Max,
  MaxLength,
} from 'class-validator';

export class CreateMenuDto {
  @ApiProperty({ description: '菜单名称', example: '用户管理' })
  @IsNotEmpty({ message: '菜单名称不能为空' })
  @IsString()
  @MaxLength(50)
  name: string;

  @ApiProperty({ description: '权限标识', example: 'user:manage' })
  @IsNotEmpty({ message: '权限标识不能为空' })
  @IsString()
  @MaxLength(50)
  code: string;

  @ApiProperty({ description: '路由路径', example: '/system/user', required: false })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  path?: string;

  @ApiProperty({ description: '图标', example: 'UserOutlined', required: false })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  icon?: string;

  @ApiProperty({ description: '父级菜单ID', required: false })
  @IsOptional()
  @IsString()
  parentId?: string;

  @ApiProperty({ description: '排序号', example: 0, required: false })
  @IsOptional()
  @IsInt()
  @Min(0)
  sort?: number;

  @ApiProperty({ description: '类型 1:目录 2:菜单 3:按钮', example: 2, required: false })
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(3)
  type?: number;

  @ApiProperty({ description: '状态 0:禁用 1:启用', example: 1, required: false })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(1)
  status?: number;
}
//AI-end