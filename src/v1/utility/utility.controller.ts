import { Controller, Get, HttpCode } from '@nestjs/common';
import { UtilityService } from './utility.service';
import { UtilityPingDto } from './dto/utility-ping.dto';
import { UtilityHealthcheckDto } from './dto/utility-healthcheck.dto';
import { WebResponseDto } from 'src/common/dto/web-response.dto';

@Controller('/v1/utilities')
export class UtilityController {
  constructor(private readonly utilityService: UtilityService) {}
  @Get('/ping')
  @HttpCode(200)
  ping(): WebResponseDto<UtilityPingDto> {
    const result = this.utilityService.ping();

    return new WebResponseDto({
      data: result,
      message: 'Successfully pinged the utility service',
    });
  }

  @Get('/healthcheck')
  @HttpCode(200)
  async healthcheck(): Promise<WebResponseDto<UtilityHealthcheckDto>> {
    const result = await this.utilityService.healthcheck();

    return new WebResponseDto({
      data: result,
      message: 'Successfully performed health check on the utility service',
    });
  }
}
