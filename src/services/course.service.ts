import { Course, ICourseRepository, RegisterCourse } from "../types/course";

export class CourseService {
    constructor(private courseRepository: ICourseRepository) { }
    async fetchAll() {
        return this.courseRepository.findAll()
    }

    async fetchById(id: string) {
        return this.courseRepository.findById(id)
    }

    async create(course: Course) {
        return this.courseRepository.create(course)
    }

    async update(id: string, course: Course) {
        return this.courseRepository.update(id, course)
    }

    async registerUser(id: string, user: RegisterCourse) {
        return this.courseRepository.registerUser(id, user)
    }
}