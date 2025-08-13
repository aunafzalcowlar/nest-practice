import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class EpisodesService {
  constructor(private prisma: PrismaService) {}

  async create(data: { title: string }) {
    return this.prisma.episode.create({
      data,
    });
  }

  async findAll() {
    return this.prisma.episode.findMany();
  }

  async findOne(id: number) {
    return this.prisma.episode.findUnique({
      where: { id },
    });
  }

  async update(id: number, data: { title?: string }) {
    return this.prisma.episode.update({
      where: { id },
      data,
    });
  }

  async remove(id: number) {
    return this.prisma.episode.delete({
      where: { id },
    });
  }
}
