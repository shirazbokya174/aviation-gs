import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class StudentsService {
    constructor(private prisma: PrismaService) { }

    async createStudent(dto: any) {
        return { success: true, dto };
    }

    async findMany(search?: string) {
        return this.prisma.user.findMany({
            where: { role: 'student' },
            include: { student: true },
            orderBy: { createdAt: 'desc' }
        });
    }

    async findOne(id: string) {
        return this.prisma.user.findUnique({
            where: { id },
            include: { student: true }
        });
    }
}
