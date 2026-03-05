import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CoursesService {
    constructor(private prisma: PrismaService) { }

    async findMany(category?: string, status?: string) {
        return this.prisma.course.findMany({
            include: { instructor: true },
            orderBy: { createdAt: 'desc' }
        });
    }

    async findOne(id: string) {
        return this.prisma.course.findUnique({
            where: { id },
            include: { chapters: { include: { videos: true } } }
        });
    }

    async createCourse(dto: any) {
        return { success: true, data: dto };
    }

    async updateCourse(id: string, dto: any) {
        return { success: true, data: { id, ...dto } };
    }

    async addChapter(courseId: string, dto: any) {
        return { success: true, data: dto };
    }

    async getSignedVideoUrls(courseId: string, chapterId: string) {
        return {
            success: true,
            data: {
                videos: [
                    { videoId: 'vid_123', title: 'Example', url: 'https://cdn.example.com/xyz', duration: 120 }
                ]
            }
        };
    }
}
