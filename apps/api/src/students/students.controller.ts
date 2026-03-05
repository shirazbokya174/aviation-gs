import { Controller, Get, Post, Body, Query, Param, Put, Patch, UseGuards } from '@nestjs/common';
import { StudentsService } from './students.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller()
export class StudentsController {
    constructor(private readonly studentsService: StudentsService) { }

    @Roles('super_admin', 'admin')
    @Post('admin/students')
    async createStudent(@Body() dto: any) {
        return this.studentsService.createStudent(dto);
    }

    @Roles('super_admin', 'admin', 'hr', 'finance', 'teacher')
    @Get('students')
    async listStudents(@Query('search') search: string) {
        return this.studentsService.findMany(search);
    }

    @Get('students/:id')
    async getStudent(@Param('id') id: string) {
        return this.studentsService.findOne(id);
    }
}
