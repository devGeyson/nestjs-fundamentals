import { Module } from '@nestjs/common'
import { PrismaModule } from '../../prisma.module.js'
import { TasksController } from './tasks.controller.js'
import { TasksService } from './tasks.service.js'
import { PrismaService } from '../../prisma.service.js'

@Module({
  controllers: [TasksController],
  providers: [TasksService, PrismaService],
  imports: [PrismaModule],
})
export class TasksModule {}
