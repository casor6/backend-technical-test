import { CourseMongoRepository } from "@/repositories/course.mongo.repository";
import { Course, RegisterCourse } from "@/types/course";

export class CourseService {
    constructor(private courseMongoRepository: CourseMongoRepository) { }
    async fetchAll() {
        return this.courseMongoRepository.findAll()
    }

    async fetchById(id: string) {
        return this.courseMongoRepository.findById(id)
    }

    async create(course: Course) {
        return this.courseMongoRepository.create(course)
    }

    async update(id: string, course: Course) {
        return this.courseMongoRepository.update(id, course)
    }

    async registerUser(id: string, user: RegisterCourse) {
        return this.courseMongoRepository.registerUser(id, user)
    }
}