import { Module } from '@nestjs/common';
import { ClsModule } from 'nestjs-cls';
import { CommonModule } from './common/common.module';
import { AttachmentModule } from './v1/attachment/attachment.module';
import { UtilityModule } from './v1/utility/utility.module';

@Module({
  imports: [
    ClsModule.forRoot({
      global: true,
      middleware: {
        mount: true,
      },
    }),
    CommonModule,
    UtilityModule,
    AttachmentModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
