import { Body, Controller, Get, Post } from '@nestjs/common';
import { RequestService } from './request.service';
import { RegisterRequestDto } from '@app/common/dto/register-request.dto';

@Controller('request')
export class RequestController {
  constructor(private readonly requestService: RequestService) { }

  @Post()
  async registerRequest(@Body() request: RegisterRequestDto) {
    return await this.requestService.registerRequest(request);
  }
}
