import {
  registerDecorator,
  ValidationArguments,
  ValidationOptions,
} from 'class-validator';

export function UniqueArrayValue(
  property: string,
  validationOptions?: ValidationOptions,
) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      name: 'UniqueArrayValue',
      target: object.constructor,
      propertyName,
      constraints: [property],
      options: validationOptions,
      validator: {
        validate(values: unknown, args: ValidationArguments) {
          if (!Array.isArray(values)) return false;
          const prop = args.constraints[0] as string;
          const items = values.map(
            (item: Record<string, unknown>) => item[prop],
          );
          return items.length === new Set(items).size;
        },
        defaultMessage(args: ValidationArguments) {
          return `${args.constraints[0]} must be unique`;
        },
      },
    });
  };
}
