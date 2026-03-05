import { Controller, Get, Post, Put, Patch, Body, Query, Param, UseGuards } from '@nestjs/common';
import { CoursesService } from './courses.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('courses')
export class CoursesController {
    constructor(private readonly coursesService: CoursesService) { }

    @Get()
    async listCourses(@Query('category') category: string, @Query('status') status: string) {
        return this.coursesService.findMany(category, status);
    }

    @Get(':courseId')
    async getCourse(@Param('courseId') courseId: string) {
        return this.coursesService.findOne(courseId);
    }

    @Roles('super_admin', 'admin', 'teacher')
    @Post()
    async createCourse(@Body() dto: any) {
        return this.coursesService.createCourse(dto);
    }

    @Roles('super_admin', 'admin', 'teacher')
    @Put(':courseId')
    async updateCourse(@Param('courseId') courseId: string, @Body() dto: any) {
        return this.coursesService.updateCourse(courseId, dto);
    }

    @Roles('super_admin', 'admin', 'teacher')
    @Patch(':courseId/status')
    async updateStatus(@Param('courseId') courseId: string, @Body('status') status: string) {
        return this.coursesService.updateCourse(courseId, { status });
    }

    @Roles('super_admin', 'admin', 'teacher')
    @Post(':courseId/chapters')
    async addChapter(@Param('courseId') courseId: string, @Body() dto: any) {
        return this.coursesService.addChapter(courseId, dto);
    }

    @Roles('student')
    @Get(':courseId/chapters/:chapterId/videos')
    async getVideos(@Param('courseId') courseId: string, @Param('chapterId') chapterId: string) {
        return this.coursesService.getSignedVideoUrls(courseId, chapterId);
    }
}
