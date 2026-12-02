import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateMatriculaDto } from './dto/create-matricula.dto.js';
import { UpdateMatriculaDto } from './dto/update-matricula.dto.js';

@Injectable()
export class MatriculasService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.matricula.findMany({
      include: { curso: true, user: { select: { id: true, name: true, email: true } } },
    });
  }

  findMine(userId: number) {
    return this.prisma.matricula.findMany({
      where: { userId },
      include: { curso: true },
    });
  }

  async findOne(id: number) {
    const matricula = await this.prisma.matricula.findUnique({
      where: { id },
      include: { curso: true },
    });
    if (!matricula) {
      throw new NotFoundException('Matrícula no encontrada');
    }
    return matricula;
  }

  async create(userId: number, createMatriculaDto: CreateMatriculaDto) {
    const curso = await this.prisma.curso.findUnique({
      where: { id: createMatriculaDto.cursoId },
    });
    if (!curso) {
      throw new NotFoundException('Curso no encontrado');
    }
    if (curso.estado !== 'ABIERTO') {
      throw new BadRequestException('El curso no está abierto');
    }

    const existing = await this.prisma.matricula.findFirst({
      where: { userId, cursoId: createMatriculaDto.cursoId },
    });
    if (existing) {
      throw new ConflictException('Ya tienes una matrícula para este curso');
    }

    return this.prisma.matricula.create({
      data: {
        userId,
        cursoId: createMatriculaDto.cursoId,
        mensaje: createMatriculaDto.mensaje,
      },
    });
  }

  async update(id: number, updateMatriculaDto: UpdateMatriculaDto) {
    const matricula = await this.findOne(id);

    if (
      updateMatriculaDto.estado === 'APROBADA' &&
      matricula.estado !== 'APROBADA'
    ) {
      const result = await this.prisma.curso.updateMany({
        where: { id: matricula.cursoId },
        data: { cupos: { decrement: 1 } },
      });
      if (result.count === 0) {
        throw new BadRequestException('El curso no tiene cupos disponibles');
      }
    }

    return this.prisma.matricula.update({
      where: { id },
      data: { estado: updateMatriculaDto.estado },
    });
  }
}
