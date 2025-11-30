import { REQUEST_QUEUE } from '@app/common/constants/constants';
import { Processor, WorkerHost } from '@nestjs/bullmq';
import { RegisterRequestDto } from '@app/common/dto/register-request.dto';
import { Job } from 'bullmq';
import { Logger } from '@nestjs/common';


@Processor(REQUEST_QUEUE)
export class QueueService extends WorkerHost {
  private readonly logger = new Logger(QueueService.name);

  async process(job: Job<RegisterRequestDto>) {
    this.logger.debug(`Processing job with number: ${job.id} and data: ${JSON.stringify(job.data)}`);
  }
}
