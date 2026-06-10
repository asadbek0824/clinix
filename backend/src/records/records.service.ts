import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateRecordDto, UpdateRecordDto } from './records.dto';

@Injectable()
export class RecordsService {
  constructor(private prisma: PrismaService) {}

  async findAll(doctorId?: number) {
    return this.prisma.medicalRecord.findMany({
      where: doctorId ? { doctorId } : {},
      include: {
        patient: true,
        doctor: { select: { fullName: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findByPatient(patientId: number) {
    return this.prisma.medicalRecord.findMany({
      where: { patientId },
      include: {
        doctor: { select: { fullName: true, username: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: number) {
    const record = await this.prisma.medicalRecord.findUnique({
      where: { id },
      include: {
        patient: true,
        doctor: { select: { fullName: true } },
      },
    });
    if (!record) throw new NotFoundException('Record not found');
    return record;
  }

  async create(dto: CreateRecordDto, doctorId: number) {
    const { patientId, ...data } = dto;
    return this.prisma.medicalRecord.create({
      data: {
        ...data,
        patient: { connect: { id: patientId } },
        doctor: { connect: { id: doctorId } },
      },
      include: {
        patient: true,
        doctor: { select: { fullName: true } },
      },
    });
  }

  async update(id: number, dto: UpdateRecordDto) {
    const { patientId, ...data } = dto;
    return this.prisma.medicalRecord.update({
      where: { id },
      data,
      include: {
        patient: true,
        doctor: { select: { fullName: true } },
      },
    });
  }

  async delete(id: number) {
    return this.prisma.medicalRecord.delete({ where: { id } });
  }
}
