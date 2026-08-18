/**
 * ITemplateHydrationService
 * Abstract service interface for template rendering
 *
 * Following Dependency Inversion Principle:
 * - Application layer defines the interface
 * - Infrastructure layer provides implementation (Handlebars, Mustache, etc.)
 */
export abstract class INotificationTemplateHydrationService {
  /**
   * Render a template with provided context
   * @param template - The template string with templating syntax
   * @param context - The data object to populate the template
   * @returns Rendered string
   */
  abstract render(template: string | null, context: Record<string, any>): string | null;

  /**
   * Render title, body, and optionally actionUrl templates
   * @param titleTemplate - Template for the title
   * @param bodyTemplate - Template for the body
   * @param context - The data object to populate templates
   * @param actionUrlPattern - Optional template for the action URL
   * @returns Object with rendered content
   */
  abstract renderNotification(
    titleTemplate: string,
    bodyTemplate: string,
    context: Record<string, any>,
    actionUrlPattern?: string | null,
  ): NotificationRenderResult;

  /**
   * Validate template syntax without rendering
   * @param template - The template string to validate
   * @returns Validation result
   */
  abstract validateTemplate(template: string): NotificationTemplateValidationResult;

  /**
   * Extract variables from template
   * @param template - The template string
   * @returns Array of variable names
   */
  abstract extractVariables(template: string): string[];
}

/**
 * DTOs for service operations
 */
export interface NotificationRenderResult {
  title: string;
  body: string;
  actionUrl?: string | null;
}

export interface NotificationTemplateValidationResult {
  isValid: boolean;
  error?: string;
}

