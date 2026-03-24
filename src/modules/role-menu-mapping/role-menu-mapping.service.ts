import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreateRoleMenuMappingDto } from './dto/create-role-menu-mapping.dto';
import { UpdateRoleMenuMappingDto } from './dto/update-role-menu-mapping.dto';
import {
  RoleMaster,
  SpecializationMaster,
} from '../roles/entities/role.entity';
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

    @InjectRepository(SpecializationMaster)
    private readonly specializationMasterRepository: Repository<SpecializationMaster>,
  ) {}

  async create(
    createRoleMenuMappingDto: CreateRoleMenuMappingDto,
    user: any,
    specializationId,
  ) {
    try {
      const { menuId } = createRoleMenuMappingDto;

      // Validate role
      const existingSpecialization =
        await this.specializationMasterRepository.findOne({
          where: { id: specializationId, status: 1 },
        });
      if (!existingSpecialization) {
        throw new HttpException(
          'No Specialization Found',
          HttpStatus.NOT_FOUND,
        );
      }

      // Validate menu
      const menu = await this.menuMasterRepository.findOne({
        where: { id: menuId, status: 1 },
      });
      if (!menu) {
        throw new HttpException('Menu not found', HttpStatus.NOT_FOUND);
      }

      // Check for duplicate mapping
      const existingMapping = await this.roleMenuMappingRepository.findOne({
        where: {
          specializationId: Number(specializationId),
          menuId: Number(menuId),
        },
      });
      console.log(existingMapping);
      if (existingMapping) {
        await this.roleMenuMappingRepository.remove(existingMapping);
        return 'Unmapped Successfully';
      }

      // Create new mapping
      const newMapping = this.roleMenuMappingRepository.create({
        specialization: { id: specializationId } as SpecializationMaster,
        menu: { id: menuId } as MenuMaster,
        createdBy: user.id,
      });

      await this.roleMenuMappingRepository.save(newMapping);
      return 'Mapped Successfully';
    } catch (err: any) {
      if (err.status) throw err;
      throw new HttpException(
        err.message || 'Something went wrong',
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  async findAllb(page: number = 1, limit: number = 10) {
    const allSpecialization = await this.specializationMasterRepository.find();
    const allMenus = await this.menuMasterRepository
      .createQueryBuilder('menu')
      .leftJoinAndSelect('menu.parent', 'parent')
      .select(['menu.id', 'menu.name', 'parent.id'])
      .getMany();

    const mappings = await this.roleMenuMappingRepository.find();

    // Group mappings by roleId
    const mappingMap = new Map<number, Set<number>>();
    mappings.forEach((m) => {
      if (!mappingMap.has(m.specializationId)) {
        mappingMap.set(m.specializationId, new Set());
      }
      mappingMap.get(m.specializationId).add(m.menuId);
    });

    // Build the role list
    const roleList = allSpecialization.map((specialization: any) => {
      const mappedMenus = allMenus
        .filter((menu: any) => mappingMap.get(specialization.id)?.has(menu.id))
        .map((menu) => ({
          menuId: menu.id.toString(),
          menuName: menu.name,
        }));

      return {
        roleId: specialization.id.toString(),
        roleName: specialization.name,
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

  async findAll(page: number = 1, limit: number = 10) {
    // Step 1: Get all roles (specializations)
    const allSpecialization = await this.specializationMasterRepository.find();

    // Step 2: Get only valid menus (active + parent active)
    const allMenus = await this.menuMasterRepository
      .createQueryBuilder('menu')
      .leftJoinAndSelect('menu.parent', 'parent')
      .where('menu.status = :active', { active: 1 })
      .andWhere('(parent.id IS NULL OR parent.status = :active)', { active: 1 })
      .select([
        'menu.id',
        'menu.name',
        'menu.status',
        'parent.id',
        'parent.status',
      ])
      .getMany();

    // Step 3: Get mappings
    const mappings = await this.roleMenuMappingRepository.find();

    // Step 4: Group mappings by specializationId
    const mappingMap = new Map<number, Set<number>>();

    mappings.forEach((m) => {
      if (!mappingMap.has(m.specializationId)) {
        mappingMap.set(m.specializationId, new Set());
      }
      mappingMap.get(m.specializationId)?.add(m.menuId);
    });

    // Step 5: Build role list with filtered menus
    const roleList = allSpecialization.map((specialization: any) => {
      const mappedMenus = allMenus
        .filter((menu: any) => mappingMap.get(specialization.id)?.has(menu.id))
        .map((menu) => ({
          menuId: menu.id.toString(),
          menuName: menu.name,
        }));

      return {
        roleId: specialization.id.toString(),
        roleName: specialization.name,
        permissions: mappedMenus.length ? mappedMenus : [],
      };
    });

    // Step 6: Return response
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
