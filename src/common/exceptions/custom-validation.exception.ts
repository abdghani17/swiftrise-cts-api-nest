import { BadRequestException } from '@nestjs/common';

export class CustomValidationException extends BadRequestException {
  constructor(field: string, message: string);
  constructor(errors: Record<string, string>);
  constructor(
    fieldOrErrors: string | Record<string, string>,
    message?: string,
  ) {
    if (typeof fieldOrErrors === 'string' && message) {
      super({
        message: 'Validation failed. Please check your input and try again.',
        errors: [{ [fieldOrErrors]: message }],
      });
    } else if (typeof fieldOrErrors === 'object') {
      const errors = Object.entries(fieldOrErrors).map(([field, msg]) => ({
        [field]: msg,
      }));

      super({
        message: 'Validation failed. Please check your input and try again.',
        errors,
      });
    } else {
      throw new Error('Invalid constructor arguments');
    }
  }
}
