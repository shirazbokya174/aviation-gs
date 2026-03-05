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
import { createClient } from '@/utils/supabase/client';

export default function StudentsPage() {
    const [students, setStudents] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const supabase = createClient();

    useEffect(() => {
        async function fetchStudents() {
            try {
                const { data: sessionData } = await supabase.auth.getSession();
                const token = sessionData.session?.access_token;

                if (!token) {
                    console.error('No Supabase session token found');
                    setStudents([]);
                    setLoading(false);
                    return;
                }

                console.log('Sending token to backend:', token.substring(0, 20) + '...');
                const res = await fetch('http://localhost:3001/students', {
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    }
                });

                if (res.ok) {
                    const data = await res.json();
                    setStudents(Array.isArray(data) ? data : []);
                } else {
                    const errData = await res.text();
                    console.error('Failed to fetch students. Status:', res.status, errData);
                    setStudents([]);
                }
            } catch (err) {
                console.error('Fetch error:', err);
                setStudents([]);
            } finally {
                setLoading(false);
            }
        }

        fetchStudents();
    }, []);

    return (
        <div className="flex flex-col gap-4">
            <Card>
                <CardHeader>
                    <CardTitle>Students Map</CardTitle>
                    <CardDescription>
                        Manage your school's enrolled students.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {loading ? (
                        <div>Loading students...</div>
                    ) : (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Email</TableHead>
                                    <TableHead>Role</TableHead>
                                    <TableHead>Date Created</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {students.map((student) => (
                                    <TableRow key={student.id}>
                                        <TableCell className="font-medium">{student.email}</TableCell>
                                        <TableCell>{student.role}</TableCell>
                                        <TableCell>{new Date(student.createdAt).toLocaleDateString()}</TableCell>
                                        <TableCell className="text-right">
                                            <button className="text-primary hover:underline">View Profile</button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                                {students.length === 0 && (
                                    <TableRow>
                                        <TableCell colSpan={4} className="text-center">
                                            No students found.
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
