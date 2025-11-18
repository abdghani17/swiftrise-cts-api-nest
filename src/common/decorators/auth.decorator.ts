import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { UserPayloadDto } from '../dto/user-payload.dto';

interface RequestWithUser extends Request {
  user: UserPayloadDto;
}

export const Auth = createParamDecorator(
  (data: keyof UserPayloadDto | undefined, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest<RequestWithUser>();
    const user = request.user;

    return data ? user?.[data] : user;
  },
);

export const CurrentUser = Auth;
