import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreateRoleMenuMappingDto } from './dto/create-role-menu-mapping.dto';
import { UpdateRoleMenuMappingDto } from './dto/update-role-menu-mapping.dto';
import { RoleMaster } from '../roles/entities/role.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Not, Repository } from 'typeorm';
import { MenuMaster } from '../menu/entities/menu.entity';
import { RoleMenuMapping } from './entities/role-menu-mapping.entity';

@Injectable()
export class RoleMenuMappingService {
  constructor(
    @InjectRepository(RoleMaster)
    private readonly roleMasterRepository: Repository<RoleMaster>,

    @InjectRepository(MenuMaster)
    private readonly menuMasterRepository: Repository<MenuMaster>,

    @InjectRepository(RoleMenuMapping)
    private readonly roleMenuMappingRepository: Repository<RoleMenuMapping>,
  ) {}

  async create(createRoleMenuMappingDto: CreateRoleMenuMappingDto, user: any) {
    try {
      const { roleId, menuId } = createRoleMenuMappingDto;

      // Validate role
      const existingRole = await this.roleMasterRepository.findOne({
        where: { id: roleId },
      });
      if (!existingRole) {
        throw new HttpException('No Role Found', HttpStatus.NOT_FOUND);
      }

      // Validate menu
      const menu = await this.menuMasterRepository.findOne({
        where: { id: menuId },
      });
      if (!menu) {
        throw new HttpException('Menu not found', HttpStatus.NOT_FOUND);
      }

      // Check for duplicate mapping
      const existingMapping = await this.roleMenuMappingRepository.findOne({
        where: { roleId: Number(roleId), menuId: Number(menuId) },
      });
      console.log(existingMapping);
      if (existingMapping) {
        await this.roleMenuMappingRepository.remove(existingMapping);
        return 'Unmapped Successfully';
      }

      // Create new mapping
      const newMapping = this.roleMenuMappingRepository.create({
        role: { id: roleId } as RoleMaster,
        menu: { id: menuId } as MenuMaster,
        createdBy: user.id,
      });

      await this.roleMenuMappingRepository.save(newMapping);
      return 'Mapped Successfully';
    } catch (err) {
      if (err.status) throw err;
      throw new HttpException(
        err.message || 'Something went wrong',
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  async findAll(page: number = 1, limit: number = 10) {
    const allRoles = await this.roleMasterRepository.find();
    const allMenus = await this.menuMasterRepository
      .createQueryBuilder('menu')
      .leftJoinAndSelect('menu.parent', 'parent')
      .select(['menu.id', 'menu.name', 'parent.id'])
      .getMany();

    const mappings = await this.roleMenuMappingRepository.find();

    // Group mappings by roleId
    const mappingMap = new Map<number, Set<number>>();
    mappings.forEach((m) => {
      if (!mappingMap.has(m.roleId)) {
        mappingMap.set(m.roleId, new Set());
      }
      mappingMap.get(m.roleId).add(m.menuId);
    });

    // Build the role list
    const roleList = allRoles.map((role: any) => {
      const mappedMenus = allMenus
        .filter((menu: any) => mappingMap.get(role.id)?.has(menu.id))
        .map((menu) => ({
          menuId: menu.id.toString(),
          menuName: menu.name,
        }));

      return {
        roleId: role.id.toString(),
        roleName: role.name,
        permissions: mappedMenus.length ? mappedMenus : [],
      };
    });
    return {
      allMenuList: allMenus.map((menu) => ({
        id: menu.id,
        name: menu.name,
        status: menu.status,
        parentId: menu.parent?.id ?? null,
      })),
      roleList,
    };
  }
}
