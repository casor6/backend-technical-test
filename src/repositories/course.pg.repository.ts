import { Course } from "../models/course.pg.entity";
import { Course as CourseType, RegisterCourse } from "@/types/course";
import { Repository } from "typeorm";
import { ICourseRepository } from "../types/course";
import { User } from "../models/user.pg.entity";

export class CoursePgRepository implements ICourseRepository {
    constructor(private repository: Repository<Course>, private userRepository: Repository<User>) { }
    async findAll() {
        return this.repository.find({ relations: { users: true } })
    }
    async findById(id: string) {
        return this.repository.findOne({ where: { id: parseInt(id) }, relations: { users: true } })
    }
    async create(course: CourseType) {
        return this.repository.save(course)
    }
    async update(id: string, course: CourseType) {
        return this.repository.update(parseInt(id), course)
    }
    async registerUser(id: string, registerCourse: RegisterCourse) {
        const course = await this.findById(id)
        if (!course) {
            throw Object.assign(new Error("Course not found"), { status: 404 });
        }
        let user = await this.userRepository.findOneBy({ email: registerCourse.email })
        if (!user) {
            const newUser = this.userRepository.create(registerCourse)
            await this.userRepository.save(newUser)
            user = newUser
        }
        course.users = [...(course.users ?? []), user]
        return this.repository.save(course)
    }
}