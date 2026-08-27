import { Type } from 'class-transformer';
import { IsArray, IsBoolean, IsEnum, IsOptional, IsString, ValidateNested } from 'class-validator';

import { NotificationPriority } from '@shared/domain/enums';

import { UpdateNotificationTemplateCommand } from '@modules/notification/internal/application/commands/update-template.command';
import { TemplateTranslationDto } from './create-template.dto';

export class UpdateTemplateRequestDto {
  @IsOptional()
  @IsString()
  name?: string;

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

  toCommand(): UpdateNotificationTemplateCommand {
    const translations = this.translations ? [...this.translations] : undefined;

    // Map title/body to EN if provided as top-level fields
    if (this.title && this.body) {
      if (!translations) {
        // If no translations array provided, create one with the EN translation
        return {
          name: this.name,
          translations: [{ locale: 'en', title: this.title, body: this.body }],
          priority: this.priority,
          channels: this.channels,
          isMandatory: this.isMandatory,
        };
      } else {
        // If translations array provided, ensure EN is updated or added
        const enIndex = translations.findIndex(t => t.locale === 'en');
        if (enIndex >= 0) {
          translations[enIndex] = { locale: 'en', title: this.title, body: this.body };
        } else {
          translations.push({ locale: 'en', title: this.title, body: this.body });
        }
      }
    }

    return {
      name: this.name,
      translations,
      priority: this.priority,
      channels: this.channels,
      isMandatory: this.isMandatory,
    };
  }
}
