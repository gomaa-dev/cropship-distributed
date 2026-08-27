import { NotificationPriority } from '@shared/domain/enums';

import { NotificationTemplate } from '../../../domain/models/notification-template.aggregate';

describe('NotificationTemplate Aggregate', () => {
  const createProps = {
    name: 'Welcome Email',
    eventCode: 'USER_CREATED',
    translations: [
      {
        locale: 'en',
        title: 'Welcome {{name}}!',
        body: 'We are glad you joined us, {{name}}. Your email is {{email}}.',
      },
    ],
    priority: NotificationPriority.NORMAL,
    channels: ['EMAIL'],
  };

  it('should create a valid template', () => {
    const template = NotificationTemplate.create(createProps);

    expect(template.id).toBeDefined();
    expect(template.name).toBe(createProps.name);
    expect(template.isActive).toBe(true);
    expect(template.version).toBe(1);
    expect(template.getTranslation('en')?.title).toBe(createProps.translations[0].title);
  });

  it('should update template properties and increment version', () => {
    const template = NotificationTemplate.create(createProps);
    template.update({ name: 'Updated Name' });
    template.updateTranslation('en', 'New Title', 'New Body');

    expect(template.getTranslation('en')?.title).toBe('New Title');
    expect(template.version).toBe(2);
  });

  it('should activate and deactivate', () => {
    const template = NotificationTemplate.create(createProps);
    template.deactivate();
    expect(template.isActive).toBe(false);

    template.activate();
    expect(template.isActive).toBe(true);
  });

  it('should extract required variables from title and body', () => {
    const template = NotificationTemplate.create(createProps);
    const variables = template.getRequiredVariables();

    expect(variables).toContain('name');
    expect(variables).toContain('email');
    expect(variables.length).toBe(2);
  });

  it('should check if channel is supported', () => {
    const template = NotificationTemplate.create(createProps);
    expect(template.supportsChannel('EMAIL')).toBe(true);
    expect(template.supportsChannel('SMS')).toBe(false);

    const universalTemplate = NotificationTemplate.create({
      ...createProps,
      channels: null,
    });
    expect(universalTemplate.supportsChannel('SMS')).toBe(true);
  });
});
