import { PROCESS_REQUEST_JOB, REQUEST_QUEUE } from '@app/common/constants/constants';
import { RegisterRequestDto } from '@app/common/dto/register-request.dto';
import { InjectQueue } from '@nestjs/bullmq';
import { Injectable } from '@nestjs/common';
import { Queue } from 'bullmq';

@Injectable()
export class RequestService {

  constructor(@InjectQueue(REQUEST_QUEUE) private readonly requestQueue: Queue) { }

  async registerRequest(request: RegisterRequestDto) {
    await this.requestQueue.add(
      PROCESS_REQUEST_JOB,
      request);
  }
}
