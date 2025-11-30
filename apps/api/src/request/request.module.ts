import { Module } from '@nestjs/common';
import { RequestController } from './request.controller';
import { RequestService } from './request.service';
import { REQUEST_QUEUE } from '@app/common';
import { BullModule } from '@nestjs/bullmq';

@Module({
  imports: [
    BullModule.registerQueue({
      name: REQUEST_QUEUE
    }),
  ],
  controllers: [RequestController],
  providers: [RequestService],
})
export class RequestModule { }
