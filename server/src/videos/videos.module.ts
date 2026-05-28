import { Module } from '@nestjs/common'
import { VideosService } from './videos.service'
import { VideosController } from './videos.controller'
import { SupabaseModule } from '../supabase/supabase.module'

@Module({
    imports: [SupabaseModule], // IMPORTANT FIX
    controllers: [VideosController],
    providers: [VideosService],
})
export class VideosModule { }