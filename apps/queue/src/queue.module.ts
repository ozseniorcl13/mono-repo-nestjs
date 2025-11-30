import { CommonModule } from "@app/common";
import { Module } from "@nestjs/common";
import { RequestModule } from "./request/request.module";


@Module({
  imports: [CommonModule, RequestModule],
  providers: [],
})
export class QueueModule { }