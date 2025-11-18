import { ApiProperty } from '@nestjs/swagger';

export class PaginationMetaDto {
  @ApiProperty({ example: 1 })
  current_page!: number;

  @ApiProperty({ example: 10 })
  per_page!: number;

  @ApiProperty({ example: 100 })
  total!: number;

  @ApiProperty({ example: 10 })
  last_page!: number;

  @ApiProperty({ example: true })
  has_next_page!: boolean;

  @ApiProperty({ example: false })
  has_previous_page!: boolean;

  constructor(currentPage: number, perPage: number, total: number) {
    this.current_page = currentPage;
    this.per_page = perPage;
    this.total = total;
    this.last_page = Math.ceil(total / perPage);
    this.has_next_page = currentPage < this.last_page;
    this.has_previous_page = currentPage > 1;
  }
}

export class PaginationDto<T> {
  @ApiProperty()
  data!: T;

  @ApiProperty({ type: PaginationMetaDto })
  metadata!: PaginationMetaDto;

  constructor(data: T, currentPage: number, perPage: number, total: number) {
    this.data = data;
    this.metadata = new PaginationMetaDto(currentPage, perPage, total);
  }
}
