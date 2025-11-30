import { Module } from "@nestjs/common";
import { RequestModule } from "./request/request.module";
import { CommonModule } from "@app/common/common.module";


@Module({
  imports: [
    CommonModule,
    RequestModule
  ],
  controllers: [],
  providers: [],
})
export class ApiModule { }