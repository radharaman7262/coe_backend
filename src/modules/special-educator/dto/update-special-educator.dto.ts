import { PartialType } from '@nestjs/swagger';
import { CreateSpecialEducatorDto } from './create-special-educator.dto';

export class UpdateSpecialEducatorDto extends PartialType(CreateSpecialEducatorDto) {}
