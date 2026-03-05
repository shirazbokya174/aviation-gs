import { Controller, Get, Post, Body, Query, Param, Put, UseGuards } from '@nestjs/common';
import { InquiriesService } from './inquiries.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@Controller()
export class InquiriesController {
    constructor(private readonly inquiriesService: InquiriesService) { }

    @Post('inquiries')
    async submitInquiry(@Body() dto: any) {
        return this.inquiriesService.createInquiry(dto);
    }

    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles('super_admin', 'admin')
    @Get('admin/inquiries')
    async listInquiries(@Query('status') status: string, @Query('page') page: string, @Query('limit') limit: string) {
        return this.inquiriesService.findMany({ status, page: Number(page), limit: Number(limit) });
    }

    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles('super_admin', 'admin')
    @Put('admin/inquiries/:inquiryId')
    async updateInquiry(@Param('inquiryId') inquiryId: string, @Body() dto: any) {
        return this.inquiriesService.updateInquiry(inquiryId, dto);
    }
}
