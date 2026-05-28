import { Injectable, NotFoundException } from '@nestjs/common';
import { SupabaseService } from '../supabase/supabase.service';

export interface CreateVideoDto {
    title: string;
    description?: string;
    youtube_url?: string;
    video_url?: string;
    thumbnail_url?: string;
    category?: string;
    is_published?: boolean;
}

@Injectable()
export class VideosService {
    constructor(private supabase: SupabaseService) { }

    async findAll(adminMode = false) {
        let query = this.supabase.getClient().from('videos').select('*').order('created_at', { ascending: false });
        if (!adminMode) query = query.eq('is_published', true);
        const { data, error } = await query;
        if (error) throw error;
        return data;
    }

    async findOne(id: string) {
        const { data, error } = await this.supabase.getClient()
            .from('videos').select('*').eq('id', id).single();
        if (error || !data) throw new NotFoundException('Video not found');
        return data;
    }

    async create(dto: CreateVideoDto) {
        const { data, error } = await this.supabase.getClient()
            .from('videos').insert(dto).select().single();
        if (error) throw error;
        return data;
    }

    async update(id: string, dto: Partial<CreateVideoDto>) {
        const { data, error } = await this.supabase.getClient()
            .from('videos').update({ ...dto, updated_at: new Date().toISOString() })
            .eq('id', id).select().single();
        if (error) throw error;
        return data;
    }

    async remove(id: string) {
        const { error } = await this.supabase.getClient()
            .from('videos').delete().eq('id', id);
        if (error) throw error;
        return { message: 'Video deleted' };
    }
}