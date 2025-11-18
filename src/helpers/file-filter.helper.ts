import { Request } from 'express';
import { CustomValidationException } from 'src/common/exceptions/custom-validation.exception';

type FileFilterCallback = (error: Error | null, acceptFile: boolean) => void;

export const csvFileFilter = (
  req: Request,
  file: Express.Multer.File,
  callback: FileFilterCallback,
): void => {
  if (!file.originalname.match(/\.(csv)$/)) {
    return callback(
      new CustomValidationException('file', 'Only CSV files are allowed'),
      false,
    );
  }
  callback(null, true);
};

export const excelFileFilter = (
  req: Request,
  file: Express.Multer.File,
  callback: FileFilterCallback,
): void => {
  if (!file.originalname.match(/\.(xlsx|xls)$/)) {
    return callback(
      new CustomValidationException('file', 'Only Excel files are allowed'),
      false,
    );
  }
  callback(null, true);
};

export const imageFileFilter = (
  req: Request,
  file: Express.Multer.File,
  callback: FileFilterCallback,
): void => {
  if (!file.originalname.match(/\.(jpg|jpeg|png|gif)$/)) {
    return callback(
      new CustomValidationException('file', 'Only image files are allowed'),
      false,
    );
  }
  callback(null, true);
};
