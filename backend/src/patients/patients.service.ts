import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePatientDto, UpdatePatientDto } from './patients.dto';

@Injectable()
export class PatientsService {
  constructor(private prisma: PrismaService) {}

  async findAll(search?: string) {
    const where = search
      ? {
          OR: [
            { fullName: { contains: search, mode: 'insensitive' as any } },
            { phone: { contains: search, mode: 'insensitive' as any } },
          ],
        }
      : {};

    return this.prisma.patient.findMany({
      where,
      include: { _count: { select: { records: true } } },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: number) {
    const patient = await this.prisma.patient.findUnique({
      where: { id },
      include: {
        records: {
          include: { doctor: { select: { fullName: true } } },
          orderBy: { createdAt: 'desc' },
        },
      },
    });
    if (!patient) throw new NotFoundException('Patient not found');
    return patient;
  }

  async create(dto: CreatePatientDto) {
    const { birthDate, ...rest } = dto;
    return this.prisma.patient.create({
      data: { ...rest, birthDate: birthDate ? new Date(birthDate) : undefined },
    });
  }

  async update(id: number, dto: UpdatePatientDto) {
    const { birthDate, ...rest } = dto;
    return this.prisma.patient.update({
      where: { id },
      data: { ...rest, birthDate: birthDate ? new Date(birthDate) : undefined },
    });
  }
}
