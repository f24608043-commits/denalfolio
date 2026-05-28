
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { SupabaseService } from '../supabase/supabase.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
    constructor(
        private supabase: SupabaseService,
        private jwt: JwtService,
    ) { }

    async validateAdmin(email: string, password: string) {
        console.log('Trying to login with email:', email);

        const { data, error } = await this.supabase
            .getClient()
            .from('admins')
            .select('*')
            .eq('email', email)
            .single();

        console.log('DB Result:', data);
        console.log('DB Error:', error);

        if (error || !data) {
            throw new UnauthorizedException('Invalid credentials');
        }

        console.log('Password hash from DB:', data.password_hash);

        const valid = await bcrypt.compare(password, data.password_hash);

        console.log('Password valid:', valid);

        if (!valid) {
            throw new UnauthorizedException('Invalid credentials');
        }

        return {
            id: data.id,
            email: data.email,
            name: data.name,
        };
    }

    async login(email: string, password: string) {
        const admin = await this.validateAdmin(email, password);

        const token = this.jwt.sign({
            sub: admin.id,
            email: admin.email,
        });

        return {
            access_token: token,
            admin,
        };
    }
}