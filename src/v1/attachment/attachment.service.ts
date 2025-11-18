import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike, Not } from 'typeorm';
import { Logger } from 'winston';
import { WINSTON_MODULE_PROVIDER } from 'nest-winston';
import { Attachment } from './entities/attachment.entity';
import { CreateAttachmentDto } from './dto/create-attachment.dto';
import { UpdateAttachmentDto } from './dto/update-attachment.dto';
import { CustomValidationException } from 'src/common/exceptions/custom-validation.exception';
import {
  AttachmentDetailDto,
  AttachmentDetailItemDto,
} from './dto/attachment-detail.dto';
import { AttachmentListDto } from './dto/attachment-list.dto';
import { PaginationDto } from 'src/common/dto/pagination.dto';
import { AttachmentListQueryDto } from './dto/attachment-list-query.dto';

@Injectable()
export class AttachmentService {
  constructor(
    @Inject(WINSTON_MODULE_PROVIDER) private readonly logger: Logger,
    @InjectRepository(Attachment)
    private readonly attachmentRepository: Repository<Attachment>,
  ) {}

  async create(request: CreateAttachmentDto): Promise<AttachmentDetailDto> {
    this.logger.info(`Creating new attachment: ${JSON.stringify(request)}`);

    await this.validateUniqueName(request.name);

    const createdAttachment = await this.attachmentRepository.save(
      this.attachmentRepository.create(request),
    );

    return { attachment: this.mapToResponse(createdAttachment) };
  }

  async get(id: bigint): Promise<AttachmentDetailDto> {
    this.logger.info(`Getting attachment with ID: ${id}`);

    const attachment = await this.checkAttachmentExists(id);

    return { attachment: this.mapToResponse(attachment) };
  }

  async list(
    query: AttachmentListQueryDto,
  ): Promise<PaginationDto<AttachmentListDto>> {
    this.logger.info(
      `Getting attachments list - search: "${query.search}", page: ${query.page}, limit: ${query.limit}`,
    );

    const skip = (query.page - 1) * query.limit;
    const where = query.search ? { name: ILike(`%${query.search}%`) } : {};

    const [data, total] = await this.attachmentRepository.findAndCount({
      where,
      skip,
      take: query.limit,
      order: { createdAt: 'DESC' },
    });

    return new PaginationDto(
      { attachments: data.map((item) => this.mapToResponse(item)) },
      query.page,
      query.limit,
      total,
    );
  }

  async update(
    id: bigint,
    request: UpdateAttachmentDto,
  ): Promise<AttachmentDetailDto> {
    this.logger.info(`Updating attachment ${id}: ${JSON.stringify(request)}`);

    const [attachment] = await Promise.all([
      this.checkAttachmentExists(id),
      this.validateUniqueName(request.name, id),
    ]);

    attachment.name = request.name;

    const updatedAttachment = await this.attachmentRepository.save(attachment);

    return { attachment: this.mapToResponse(updatedAttachment) };
  }

  private async validateUniqueName(
    name: string,
    excludeId?: bigint,
  ): Promise<void> {
    const existingAttachment = await this.attachmentRepository.findOne({
      where: excludeId ? { name, id: Not(excludeId) } : { name },
    });

    if (existingAttachment) {
      throw new CustomValidationException(
        'name',
        `Attachment with name "${name}" already exists.`,
      );
    }
  }

  private async checkAttachmentExists(id: bigint): Promise<Attachment> {
    this.logger.info(`Checking if attachment with ID ${id} exists`);

    const attachment = await this.attachmentRepository.findOne({
      where: { id: id },
    });

    if (!attachment) {
      throw new NotFoundException(`Attachment not found`);
    }

    return attachment;
  }

  private mapToResponse = (attachment: Attachment): AttachmentDetailItemDto => {
    return {
      id: attachment.id.toString(),
      name: attachment.name,
    };
  };
}
