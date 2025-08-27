import { IsInt, IsOptional, IsString, IsBoolean, IsArray, ValidateNested, Min, IsPositive } from 'class-validator';
import { Transform, Type } from 'class-transformer';

export class ProjectTechDto {
  @IsString() name!: string;
  @IsOptional() @IsString() kind?: string;
}

export class CreateProjectDto {
  @IsInt() profile_id!: number;

  @IsString() title!: string;
  @IsString() slug!: string;
  @IsString() description!: string;

  @IsOptional() @IsString() image_url?: string;
  @IsOptional() @IsString() repo_url?: string;
  @IsOptional() @IsString() preview_url?: string;

  @IsOptional() @IsInt() @Min(0) sort_order?: number;
  @IsOptional() @IsBoolean() featured?: boolean;

  @IsOptional() @IsArray() @ValidateNested({ each: true }) @Type(() => ProjectTechDto)
  techs?: ProjectTechDto[];
}

export class UpdateProjectDto {
  @IsOptional() @IsInt() profile_id?: number;

  @IsOptional() @IsString() title?: string;
  @IsOptional() @IsString() slug?: string;
  @IsOptional() @IsString() description?: string;

  @IsOptional() @IsString() image_url?: string;
  @IsOptional() @IsString() repo_url?: string;
  @IsOptional() @IsString() preview_url?: string;

  @IsOptional() @IsInt() @Min(0) sort_order?: number;
  @IsOptional() @IsBoolean() featured?: boolean;

  // Si incluyes techs, el servicio puede optar por reemplazarlas completamente
  @IsOptional() @IsArray() @ValidateNested({ each: true }) @Type(() => ProjectTechDto)
  techs?: ProjectTechDto[];
}


export class ListProjectsQuery {
  @IsOptional() @Type(() => Number) @IsInt()
  profile_id?: number;

  // "true"/"false" → boolean
  @IsOptional()
  @Transform(({ value }) => value === 'true' || value === true)
  @IsBoolean()
  featured?: boolean;

  @IsOptional() @IsString()
  search?: string;

  @IsOptional() @IsString()
  tech?: string;

  @IsOptional() @IsString()
  slug?: string;

  // paginación
  @IsOptional() @Type(() => Number) @IsInt() @Min(1)
  page?: number;

  @IsOptional() @Type(() => Number) @IsInt() @Min(1)
  limit?: number;
}
