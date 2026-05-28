import { Module } from '@nestjs/common';
import { ReviewsService } from './reviews.service';
import { ReviewsController } from './reviews.controller';
import { SupabaseModule } from '../supabase/supabase.module'

@Module({
    imports: [SupabaseModule],
    providers: [ReviewsService],
    controllers: [ReviewsController],
})
export class ReviewsModule { }