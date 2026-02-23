import { z } from "zod";

export interface Course {
    name: string;
    description: string;
}

export interface RegisterCourse {
    email: string;
    name: string;
    lastName: string;
}

export const CreateCourseSchema = z.object({
    name: z.string(),
    description: z.string()
})

export const UpdateCourseSchema = z.object({
    name: z.string(),
    description: z.string()
})

export const RegisterCourseSchema = z.object({
    email: z.email(),
    name: z.string(),
    lastName: z.string()
})

export interface ICourseRepository {
    findAll(): Promise<Course[]>;
    findById(id: string): Promise<Course | null>;
    create(course: Course): Promise<Course>;
    update(id: string, course: Course): Promise<any>;
    registerUser(id: string, user: RegisterCourse): Promise<any>;
}