import { Controller, Post, UploadedFile, UseGuards, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { SupabaseService } from '../supabase/supabase.service';

@Controller('api/admin/upload')
export class UploadController {
    constructor(private supabase: SupabaseService) { }

    @UseGuards(JwtAuthGuard)
    @Post('image')
    @UseInterceptors(FileInterceptor('file'))
    async uploadImage(@UploadedFile() file: Express.Multer.File) {
        const fileName = `${Date.now()}-${file.originalname}`;
        const { data, error } = await this.supabase.getClient()
            .storage.from('media').upload(fileName, file.buffer, {
                contentType: file.mimetype,
                upsert: false,
            });

        if (error) throw error;

        const { data: urlData } = this.supabase.getClient()
            .storage.from('media').getPublicUrl(data.path);

        return { url: urlData.publicUrl };
    }
}