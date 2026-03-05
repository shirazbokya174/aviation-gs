import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { createClient } from '@supabase/supabase-js';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class JwtAuthGuard implements CanActivate {
    private supabase;

    constructor(private readonly prisma: PrismaService) {
        const supabaseUrl = process.env.SUPABASE_URL || 'https://pixwhdasoqspzhtdzjvt.supabase.co';
        const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;
        if (!supabaseUrl || !supabaseAnonKey) {
            throw new Error('Supabase URL or Anon Key is missing');
        }
        this.supabase = createClient(supabaseUrl, supabaseAnonKey);
    }

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const request = context.switchToHttp().getRequest();
        const authHeader = request.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            console.error('Missing or invalid Authorization header');
            throw new UnauthorizedException('Missing or invalid Authorization header');
        }

        const token = authHeader.split(' ')[1];

        // Supabase will validate the token
        const { data: { user }, error } = await this.supabase.auth.getUser(token);

        if (error || !user) {
            console.error('Supabase getUser error:', error);
            throw new UnauthorizedException('Invalid token');
        }

        const appUser = await this.prisma.user.findUnique({
            where: { id: user.id }
        });

        if (!appUser) {
            console.error('User UUID from Supabase not found in Prisma DB:', user.id);
            throw new UnauthorizedException('User not found in application database');
        }

        // Attach user to request
        request.user = { userId: user.id, email: user.email, role: appUser.role };

        return true;
    }
}
