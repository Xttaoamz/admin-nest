//AI-start
import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsString } from 'class-validator';

export class AssignMenusDto {
  @ApiProperty({ description: '菜单ID列表', example: [] })
  @IsArray()
  @IsString({ each: true })
  menuIds: string[];
}
//AI-end