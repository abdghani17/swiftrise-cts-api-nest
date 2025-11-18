import {
  Body,
  Controller,
  Get,
  HttpCode,
  Post,
  Param,
  ParseIntPipe,
  UseGuards,
  Query,
  Put,
} from '@nestjs/common';
import { ApiBearerAuth } from '@nestjs/swagger';
import { AttachmentService } from './attachment.service';
import { PermissionGuard } from 'src/common/guards/permission.guard';
import { RequirePermission } from 'src/common/decorators/permission.decorator';
import { CreateAttachmentDto } from './dto/create-attachment.dto';
import { UpdateAttachmentDto } from './dto/update-attachment.dto';
import { AttachmentListDto } from './dto/attachment-list.dto';
import { AttachmentDetailDto } from './dto/attachment-detail.dto';
import { WebResponseDto } from 'src/common/dto/web-response.dto';
import { AttachmentListQueryDto } from './dto/attachment-list-query.dto';

@ApiBearerAuth('access-token')
@Controller('/v1/attachments')
@UseGuards(PermissionGuard)
export class AttachmentController {
  constructor(private readonly attachmentService: AttachmentService) {}

  @Get()
  @HttpCode(200)
  @RequirePermission('multiparts_attachments', 'read')
  async list(
    @Query() query: AttachmentListQueryDto,
  ): Promise<WebResponseDto<AttachmentListDto>> {
    const result = await this.attachmentService.list(query);

    return new WebResponseDto({
      data: result.data,
      message: 'Attachments retrieved successfully',
      metadata: { ...result.metadata },
    });
  }

  @Post()
  @HttpCode(200)
  @RequirePermission('multiparts_attachments', 'create')
  async create(
    @Body() request: CreateAttachmentDto,
  ): Promise<WebResponseDto<AttachmentDetailDto>> {
    const result = await this.attachmentService.create(request);
    return new WebResponseDto({
      data: result,
      message: 'Attachment created successfully',
    });
  }

  @Get('/:id')
  @HttpCode(200)
  @RequirePermission('multiparts_attachments', 'update')
  async get(
    @Param('id', ParseIntPipe) id: bigint,
  ): Promise<WebResponseDto<AttachmentDetailDto>> {
    const result = await this.attachmentService.get(id);
    return new WebResponseDto({
      data: result,
      message: 'Attachment retrieved successfully',
    });
  }

  @Put('/:id')
  @HttpCode(200)
  @RequirePermission('multiparts_attachments', 'update')
  async update(
    @Param('id', ParseIntPipe) id: bigint,
    @Body() request: UpdateAttachmentDto,
  ): Promise<WebResponseDto<AttachmentDetailDto>> {
    const result = await this.attachmentService.update(id, request);
    return new WebResponseDto({
      data: result,
      message: 'Attachment updated successfully',
    });
  }
}
