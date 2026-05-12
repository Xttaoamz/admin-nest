//AI-start
import { ApiProperty } from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsOptional,
  IsString,
  IsArray,
  IsInt,
  Min,
  Max,
  MaxLength,
} from 'class-validator';

export class CreateRoleDto {
  @ApiProperty({ description: '角色名称', example: '管理员' })
  @IsNotEmpty({ message: '角色名称不能为空' })
  @IsString()
  @MaxLength(50)
  name: string;

  @ApiProperty({ description: '角色标识', example: 'admin' })
  @IsNotEmpty({ message: '角色标识不能为空' })
  @IsString()
  @MaxLength(50)
  code: string;

  @ApiProperty({ description: '描述', example: '系统管理员', required: false })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ description: '状态 0:禁用 1:启用', example: 1, required: false })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(1)
  status?: number;

  @ApiProperty({ description: '关联菜单ID列表', example: [], required: false })
  @IsOptional()
  @IsArray()
  menuIds?: string[];
}
//AI-end