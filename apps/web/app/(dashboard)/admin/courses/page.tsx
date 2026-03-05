'use client';

import { useEffect, useState } from 'react';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { createClient } from '@/utils/supabase/client';

export default function CoursesPage() {
    const [courses, setCourses] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const supabase = createClient();

    useEffect(() => {
        async function fetchCourses() {
            try {
                const { data: sessionData } = await supabase.auth.getSession();
                const token = sessionData.session?.access_token;

                if (!token) {
                    console.error('No Supabase session token found');
                    setCourses([]);
                    setLoading(false);
                    return;
                }

                const res = await fetch('http://localhost:3001/courses', {
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    }
                });

                if (res.ok) {
                    const data = await res.json();
                    setCourses(Array.isArray(data) ? data : []);
                } else {
                    const errData = await res.text();
                    console.error('Failed to fetch courses. Status:', res.status, errData);
                    setCourses([]);
                }
            } catch (err) {
                console.error('Fetch error:', err);
                setCourses([]);
            } finally {
                setLoading(false);
            }
        }

        fetchCourses();
    }, []);

    return (
        <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight">Courses</h1>
                <Button>
                    <Plus className="mr-2 h-4 w-4" /> Add Course
                </Button>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>All Courses</CardTitle>
                    <CardDescription>
                        Manage your course catalog and chapters.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {loading ? (
                        <div>Loading courses...</div>
                    ) : (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Title</TableHead>
                                    <TableHead>Category</TableHead>
                                    <TableHead>Published</TableHead>
                                    <TableHead>Created At</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {courses.map((course) => (
                                    <TableRow key={course.id}>
                                        <TableCell className="font-medium">{course.title}</TableCell>
                                        <TableCell>{course.category}</TableCell>
                                        <TableCell>{course.status === 'published' ? 'Yes' : (course.status.charAt(0).toUpperCase() + course.status.slice(1))}</TableCell>
                                        <TableCell>{new Date(course.createdAt).toLocaleDateString()}</TableCell>
                                        <TableCell className="text-right">
                                            <button className="text-primary hover:underline">Edit</button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                                {courses.length === 0 && (
                                    <TableRow>
                                        <TableCell colSpan={5} className="text-center">
                                            No courses found.
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
