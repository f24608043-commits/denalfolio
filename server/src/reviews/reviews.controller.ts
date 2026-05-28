import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { ReviewsService } from './reviews.service';
import type { CreateReviewDto } from './reviews.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('api')
export class ReviewsController {
    constructor(private reviews: ReviewsService) { }

    @Get('reviews')
    findApproved() {
        return this.reviews.findApproved();
    }

    @Post('reviews')
    create(@Body() dto: CreateReviewDto) {
        return this.reviews.create(dto);
    }

    @UseGuards(JwtAuthGuard)
    @Get('admin/reviews')
    findAll() {
        return this.reviews.findAll();
    }

    @UseGuards(JwtAuthGuard)
    @Put('admin/reviews/:id/approve')
    approve(@Param('id') id: string) {
        return this.reviews.approve(id);
    }

    @UseGuards(JwtAuthGuard)
    @Delete('admin/reviews/:id')
    remove(@Param('id') id: string) {
        return this.reviews.remove(id);
    }
}