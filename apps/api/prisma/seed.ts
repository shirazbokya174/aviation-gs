import { PrismaClient, UserRole } from '@prisma/client';
import { createClient } from '@supabase/supabase-js';

const prisma = new PrismaClient();

// Initialize Supabase Admin client to create Auth users
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
    console.error('Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY environment variables.');
    process.exit(1);
}

const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
    auth: { autoRefreshToken: false, persistSession: false },
});

async function main() {
    console.log('Starting seed process...');

    // Helper function to create auth user and prisma user
    async function createUser(email: string, password: string, role: UserRole, firstName: string, lastName: string) {
        // 1. Check if user already exists in auth
        const { data: { users }, error: listError } = await supabaseAdmin.auth.admin.listUsers();
        if (listError) throw listError;

        let authUserId: string;
        const existingUser = users.find((u) => u.email === email);

        if (existingUser) {
            console.log(`Auth user ${email} already exists.`);
            authUserId = existingUser.id;
        } else {
            // 2. Create in Supabase Auth
            const { data: authData, error: authError } = await supabaseAdmin.auth.admin.createUser({
                email,
                password,
                email_confirm: true,
            });
            if (authError) throw authError;
            if (!authData.user) throw new Error('User creation failed without returning an error.');
            authUserId = authData.user.id;
            console.log(`Created Supabase auth user: ${email}`);
        }

        // 3. Upsert user in Prisma
        const dbUser = await prisma.user.upsert({
            where: { email },
            update: {},
            create: {
                id: authUserId,
                email,
                role,
                firstName,
                lastName,
            },
        });
        console.log(`Upserted Prisma user: ${email} (${role})`);
        return dbUser;
    }

    // --- Seed Users ---
    const superAdmin = await createUser('admin@aviationgs.com', 'Admin@123', UserRole.super_admin, 'Super', 'Admin');
    const teacher = await createUser('teacher@aviationgs.com', 'Teacher@123', UserRole.teacher, 'John', 'Doe');
    const student1 = await createUser('student1@aviationgs.com', 'Student@123', UserRole.student, 'Alice', 'Smith');
    const student2 = await createUser('student2@aviationgs.com', 'Student@123', UserRole.student, 'Bob', 'Jones');

    // --- Seed Related Staff/Student records ---
    await prisma.staff.upsert({
        where: { id: teacher.id },
        update: {},
        create: {
            id: teacher.id,
            designation: 'Senior Instructor',
            department: 'Flight Operations',
            experienceYears: 10,
        },
    });

    const student1Profile = await prisma.student.upsert({
        where: { id: student1.id },
        update: {},
        create: {
            id: student1.id,
            admissionNumber: 'AGS-2026-001',
            gender: 'Female',
        },
    });

    const student2Profile = await prisma.student.upsert({
        where: { id: student2.id },
        update: {},
        create: {
            id: student2.id,
            admissionNumber: 'AGS-2026-002',
            gender: 'Male',
        },
    });

    // --- Seed Demo Courses ---
    const course = await prisma.course.upsert({
        where: { id: 'c0000000-0000-0000-0000-000000000001' }, // Dummy UUID if needed, but upsert usually requires unique field. Wait, Course has no unique besides ID. Let's create it if empty.
        update: {},
        create: {
            id: 'c0000000-0000-0000-0000-000000000001',
            title: 'Private Pilot License (PPL) Ground School',
            description: 'Comprehensive ground training for PPL candidates.',
            category: 'license',
            level: 'beginner',
            durationHours: 40,
            priceInr: 15000,
            instructorId: teacher.id,
            status: 'published',
        }
    });
    console.log(`Seeded course: ${course.title}`);

    // Seed Chapters
    const chapter1 = await prisma.chapter.create({
        data: {
            courseId: course.id,
            title: 'Module 1: Principles of Flight',
            sortOrder: 1,
            isFreePreview: true,
        }
    });

    // Seed Videos
    await prisma.video.create({
        data: {
            chapterId: chapter1.id,
            title: 'Aerodynamics Basics',
            s3Key: 'demo-video.mp4',
            durationSeconds: 600,
            sortOrder: 1,
        }
    });

    // Seed Quiz
    const quiz = await prisma.quiz.create({
        data: {
            title: 'Module 1 Quiz',
            courseId: course.id,
            chapterId: chapter1.id,
            timeLimitMins: 15,
            passingScore: 70,
            maxAttempts: 3,
            status: 'published',
        }
    });

    // Seed Questions
    await prisma.question.create({
        data: {
            quizId: quiz.id,
            questionText: 'The four forces of flight are:',
            options: ['Lift, Weight, Thrust, Drag', 'Lift, Gravity, Speed, Drag'],
            correctAnswer: 'Lift, Weight, Thrust, Drag',
            points: 1,
            sortOrder: 1,
        }
    });

    // Enroll Student 1
    await prisma.enrollment.create({
        data: {
            studentId: student1.id,
            courseId: course.id,
            status: 'active',
            progressPercentage: 0,
        }
    });

    console.log('Seeding completed successfully!');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
