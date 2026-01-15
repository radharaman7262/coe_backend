import { Module } from '@nestjs/common';
import { CenterService } from './center.service';
import { CenterController } from './center.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CenterMaster } from './entities/center.entity';

@Module({
  imports: [TypeOrmModule.forFeature([CenterMaster])],
  controllers: [CenterController],
  providers: [CenterService],
})
export class CenterModule {}
