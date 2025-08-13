import { IsOptional, IsString, MinLength } from 'class-validator';

export class UpdateEpisodeDto {
  @IsOptional()
  @IsString()
  @MinLength(3)
  title?: string;
}
