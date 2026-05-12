//AI-start
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Role } from './entities/role.entity';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { AssignMenusDto } from './dto/assign-menus.dto';
import { Menu } from '../menu/entities/menu.entity';

@Injectable()
export class RoleService {
  constructor(
    @InjectRepository(Role)
    private readonly roleRepository: Repository<Role>,
    @InjectRepository(Menu)
    private readonly menuRepository: Repository<Menu>,
  ) {}

  async create(createRoleDto: CreateRoleDto): Promise<Role> {
    const { menuIds, ...roleData } = createRoleDto;
    const role = this.roleRepository.create(roleData);

    if (menuIds && menuIds.length > 0) {
      const menus = await this.menuRepository.findByIds(menuIds);
      role.menus = menus;
    }

    return this.roleRepository.save(role);
  }

  async findAll(): Promise<Role[]> {
    return this.roleRepository.find();
  }

  async findOne(id: string): Promise<Role> {
    const role = await this.roleRepository.findOne({ where: { id } });
    if (!role) {
      throw new NotFoundException(`角色 ID ${id} 不存在`);
    }
    return role;
  }

  async findByCode(code: string): Promise<Role | null> {
    return this.roleRepository.findOne({ where: { code } });
  }

  async update(id: string, updateRoleDto: UpdateRoleDto): Promise<Role> {
    const { menuIds, ...roleData } = updateRoleDto;
    const role = await this.findOne(id);
    Object.assign(role, roleData);

    if (menuIds !== undefined) {
      if (menuIds.length > 0) {
        const menus = await this.menuRepository.findByIds(menuIds);
        role.menus = menus;
      } else {
        role.menus = [];
      }
    }

    return this.roleRepository.save(role);
  }

  async assignMenus(id: string, dto: AssignMenusDto): Promise<Role> {
    const role = await this.findOne(id);
    if (dto.menuIds.length > 0) {
      const menus = await this.menuRepository.findByIds(dto.menuIds);
      role.menus = menus;
    } else {
      role.menus = [];
    }
    return this.roleRepository.save(role);
  }

  async remove(id: string): Promise<void> {
    const role = await this.findOne(id);
    await this.roleRepository.remove(role);
  }
}
//AI-end