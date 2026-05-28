import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { VideosService } from './videos.service';
import type { CreateVideoDto } from './videos.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('api')
export class VideosController {
    constructor(private videos: VideosService) { }

    @Get('videos')
    findAll() {
        return this.videos.findAll(false);
    }

    @UseGuards(JwtAuthGuard)
    @Get('admin/videos')
    adminFindAll() {
        return this.videos.findAll(true);
    }

    @UseGuards(JwtAuthGuard)
    @Post('admin/videos')
    create(@Body() dto: CreateVideoDto) {
        return this.videos.create(dto);
    }

    @UseGuards(JwtAuthGuard)
    @Put('admin/videos/:id')
    update(@Param('id') id: string, @Body() dto: Partial<CreateVideoDto>) {
        return this.videos.update(id, dto);
    }

    @UseGuards(JwtAuthGuard)
    @Delete('admin/videos/:id')
    remove(@Param('id') id: string) {
        return this.videos.remove(id);
    }
}