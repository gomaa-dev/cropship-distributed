import { Type } from 'class-transformer';
import { IsArray, IsBoolean, IsEnum, IsOptional, IsString, ValidateNested } from 'class-validator';

import { NotificationPriority } from '@shared/domain/enums';

import { CreateNotificationTemplateCommand } from '@modules/notification/internal/application/commands/create-template.command';

export class TemplateTranslationDto {
  @IsString()
  locale: string;

  @IsString()
  title: string;

  @IsString()
  body: string;
}

export class CreateTemplateRequestDto {
  @IsString()
  eventCode: string;

  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsString()
  body?: string;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => TemplateTranslationDto)
  translations?: TemplateTranslationDto[];

  @IsOptional()
  @IsEnum(NotificationPriority)
  priority?: NotificationPriority;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  channels?: string[];

  @IsOptional()
  @IsBoolean()
  isMandatory?: boolean;

  toCommand(): CreateNotificationTemplateCommand {
    const translations = [...(this.translations || [])];

    // Map title/body to EN if translations is missing and they are provided
    if (this.title && this.body && !translations.some(t => t.locale === 'en')) {
      translations.push({ locale: 'en', title: this.title, body: this.body });
    }

    return {
      eventCode: this.eventCode,
      name: this.name,
      translations,
      priority: this.priority,
      channels: this.channels,
      isMandatory: this.isMandatory,
    };
  }
}
