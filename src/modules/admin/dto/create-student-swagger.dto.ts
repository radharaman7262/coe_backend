import { ApiProperty } from '@nestjs/swagger';

export class CreateStudentSwaggerDto {
  @ApiProperty()
  name: string;

  @ApiProperty()
  gender: string;

  @ApiProperty({ required: false })
  dob?: string;

  @ApiProperty({ required: false })
  udiseCode?: string;

  @ApiProperty()
  schoolName: string;

  @ApiProperty()
  gradeId: number;

  @ApiProperty({ required: false })
  languageId?: number;

  @ApiProperty()
  difficulties: string;

  @ApiProperty({ required: false })
  familyType?: string;

  @ApiProperty({ required: false })
  siblings?: string;

  @ApiProperty({ required: false })
  fatherName?: string;

  @ApiProperty({ required: false })
  fatherAge?: number;

  @ApiProperty({ required: false })
  fatherOccupation?: string;

  @ApiProperty({ required: false })
  fatherPhone?: string;

  @ApiProperty({ required: false })
  motherName?: string;

  @ApiProperty({ required: false })
  motherAge?: number;

  @ApiProperty({ required: false })
  motherOccupation?: string;

  @ApiProperty({ required: false })
  motherPhone?: string;

  /* FILE FIELD */
  @ApiProperty({
    type: 'array',
    maxItems: 2,
    items: {
      type: 'string',
      format: 'binary',
    },
    required: false,
    description: 'Upload maximum 2 PDF files (max 2MB each)',
  })
  documents?: any[];
}
