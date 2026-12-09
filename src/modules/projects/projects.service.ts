import { Injectable } from '@nestjs/common'
import { PrismaService } from '../../prisma.service.js'
import { ProjectRequestDTO } from './projetcs.dto.js'

@Injectable()
export class ProjectsService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.project.findMany()
  }

  findById(id: string) {
    return this.prisma.project.findUnique({
      where: {
        id,
      },
    })
  }

  create(data: ProjectRequestDTO) {
    return this.prisma.project.create({
      data,
    })
  }

  update(id: string, data: ProjectRequestDTO) {
    return this.prisma.project.update({
      where: {
        id,
      },
      data,
    })
  }

  async remove(id: string) {
    await this.prisma.task.deleteMany({
      where: {
        projectId: id,
      },
    })
    
    return this.prisma.project.delete({
      where: {
        id,
      },
    })
  }
}
