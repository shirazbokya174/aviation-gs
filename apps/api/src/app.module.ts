import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { StudentsModule } from './students/students.module';
import { CoursesModule } from './courses/courses.module';
import { FeesModule } from './fees/fees.module';
import { QuizzesModule } from './quizzes/quizzes.module';
import { InquiriesModule } from './inquiries/inquiries.module';

@Module({
  imports: [PrismaModule, AuthModule, UsersModule, StudentsModule, CoursesModule, FeesModule, QuizzesModule, InquiriesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
