import { BadRequestException, ValidationPipeOptions } from '@nestjs/common';

export const validationPipeConfig: ValidationPipeOptions = {
  transform: true,
  whitelist: true,
  forbidNonWhitelisted: false,
  transformOptions: {
    enableImplicitConversion: true,
  },
  exceptionFactory: (errors) => {
    const formattedErrors = errors.map((error) => ({
      [error.property]:
        Object.values(error.constraints || {})[0] || 'Validation failed',
    }));

    return new BadRequestException({
      message: 'Validation failed. Please check your input and try again.',
      errors: formattedErrors,
    });
  },
};
