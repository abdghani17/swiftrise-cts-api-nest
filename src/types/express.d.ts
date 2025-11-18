import { UserPayloadDto } from 'src/common/dto/user-payload.dto';

declare module 'express-serve-static-core' {
  interface Request {
    userPayload?: UserPayloadDto;
  }
}
