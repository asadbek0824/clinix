import { IsString, IsOptional, IsDateString, IsObject } from 'class-validator';

export class CreateRecordDto {
  patientId: number;

  @IsOptional() @IsString() institution?: string;
  @IsOptional() @IsString() recordNumber?: string;

  // Patient info
  @IsOptional() @IsDateString() birthDate?: string;
  @IsOptional() @IsString() workPlace?: string;
  
  // Diagnoses
  @IsOptional() @IsString() ambulatoryDiagnosis?: string;
  @IsOptional() @IsString() hospitalDiagnosis?: string;
  @IsOptional() @IsString() sentTo?: string;
  @IsOptional() @IsString() mainDiagnosis?: string;
  @IsOptional() @IsString() complications?: string;

  // Section 7: Anamnesis & physical exam
  @IsOptional() @IsString() anamnesis?: string;
  @IsOptional() @IsString() childInfo?: string;
  @IsOptional() @IsString() hospitalAppeal?: string;
  @IsOptional() @IsString() treatmentResult?: string;
  @IsOptional() @IsString() generalCondition?: string;

  // Physical
  @IsOptional() @IsString() muscleTone?: string;
  @IsOptional() @IsString() heartSystem?: string;
  @IsOptional() @IsString() lungSystem?: string;
  @IsOptional() @IsString() abdomen?: string;

  // Lab
  @IsOptional() @IsString() bloodAlt?: string;
  @IsOptional() @IsString() bloodAst?: string;
  @IsOptional() @IsString() bloodAnp?: string;
  @IsOptional() @IsString() bloodAnother?: string;
  @IsOptional() @IsString() urine?: string;
  @IsOptional() @IsString() bacteriology?: string;
  @IsOptional() @IsString() otherTests?: string;

  // Treatment (JSON array of treatment items)
  @IsOptional() treatment?: any;

  // Recommendations
  @IsOptional() @IsString() recommendations?: string;
}

export class UpdateRecordDto extends CreateRecordDto {}
