import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class InquiriesService {
    constructor(private prisma: PrismaService) { }

    async createInquiry(dto: any) {
        return { success: true, dto };
    }

    async findMany(params: { status?: string, page: number, limit: number }) {
        return { success: true, data: [] };
    }

    async updateInquiry(id: string, dto: any) {
        return { success: true, data: dto };
    }
}

