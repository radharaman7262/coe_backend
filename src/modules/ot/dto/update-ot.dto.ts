import { PartialType } from '@nestjs/swagger';
import { CreateOtDto } from './create-ot.dto';

export class UpdateOtDto extends PartialType(CreateOtDto) {}
