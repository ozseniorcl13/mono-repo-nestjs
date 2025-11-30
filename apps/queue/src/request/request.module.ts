import { Module } from '@nestjs/common';
import { QueueService } from './request.service';
import { CommonModule, REQUEST_QUEUE } from '@app/common';
import { BullModule } from '@nestjs/bullmq';

@Module({
  imports: [
    CommonModule,
    BullModule.registerQueue({
      name: REQUEST_QUEUE,
    }),
  ],
  controllers: [],
  providers: [QueueService],
})
export class RequestModule { }
