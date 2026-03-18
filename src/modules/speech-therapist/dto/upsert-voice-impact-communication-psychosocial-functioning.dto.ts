import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsNumber } from 'class-validator';

export class UpsertVoiceImpactCommunicationPsychosocialFunctioningDto {
  @ApiProperty()
  @IsNumber()
  studentId: number;

  @ApiProperty({ required: false })
  @IsOptional()
  voiceDisruptsDailyInteraction?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  socialWithdrawalEmbarrassment?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  peerTeasingImitation?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  childAwarenessOfVoiceDifference?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  parentConcernAboutFunctionalImpact?: any;

  @ApiProperty({ required: false })
  @IsOptional()
  percentage?: number;
}
