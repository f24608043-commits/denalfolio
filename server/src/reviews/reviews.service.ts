import { Injectable } from '@nestjs/common';
import { SupabaseService } from '../supabase/supabase.service';

export interface CreateReviewDto {
    author_name: string;
    rating: number;
    comment: string;
}

@Injectable()
export class ReviewsService {
    constructor(private supabase: SupabaseService) { }

    async findApproved() {
        const { data, error } = await this.supabase.getClient()
            .from('reviews').select('*').eq('is_approved', true).order('created_at', { ascending: false });
        if (error) throw error;
        return data;
    }

    async findAll() {
        const { data, error } = await this.supabase.getClient()
            .from('reviews').select('*').order('created_at', { ascending: false });
        if (error) throw error;
        return data;
    }

    async create(dto: CreateReviewDto) {
        const { data, error } = await this.supabase.getClient()
            .from('reviews').insert(dto).select().single();
        if (error) throw error;
        return data;
    }

    async approve(id: string) {
        const { data, error } = await this.supabase.getClient()
            .from('reviews').update({ is_approved: true }).eq('id', id).select().single();
        if (error) throw error;
        return data;
    }

    async remove(id: string) {
        const { error } = await this.supabase.getClient()
            .from('reviews').delete().eq('id', id);
        if (error) throw error;
        return { message: 'Review deleted' };
    }
}