import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  NotFoundException,
} from '@nestjs/common'
import { Reflector } from '@nestjs/core'
import { Observable } from 'rxjs'
import { VALIDATE_RESOURCES_IDS_KEY } from '../../../consts.js'
import { PrismaService } from '../../../prisma.service.js'

@Injectable()
export class ValidadeResourcesIdsInterceptor implements NestInterceptor {
  constructor(
    private readonly reflector: Reflector,
    private readonly prisma: PrismaService,
  ) {}

  async intercept(context: ExecutionContext, next: CallHandler): Promise<Observable<Request>> {
    // Validar se endpoint possuir decorator @ValidateResourcesIds
    const shouldValidate = this.reflector.get(VALIDATE_RESOURCES_IDS_KEY, context.getHandler())

    if (!shouldValidate) {
      return next.handle()
    }

    // Validar o projectId da URL
    const request = context.switchToHttp().getRequest()
    const projectId = request.params.projectId

    const project = await this.prisma.project.findFirst({
      where: {
        id: projectId,
      },
    })

    if (!project) {
      throw new NotFoundException('Project not found')
    }

    //Validar o taskId da URL, caso exista
    const taskId = request.params.taskId
    if (taskId) {
      const task = await this.prisma.task.findFirst({
        where: {
          projectId,
          id: taskId,
        },
      })

      if (!task) {
        throw new NotFoundException('Task not found')
      }
    }

    return next.handle()
  }
}
