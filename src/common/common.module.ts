import { Module } from '@nestjs/common';
import { AxiosAdapter } from './adapters/axios.adaptaer';

@Module({
  providers: [AxiosAdapter],
  exports: [AxiosAdapter],
})
export class CommonModule {}
