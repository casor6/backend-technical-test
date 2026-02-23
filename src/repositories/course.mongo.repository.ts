import { Course, RegisterCourse } from "@/types/course";
import { CourseModel } from "../models/course.mongo.model";
import { UserModel } from "../models/user.mongo.model";
import { ICourseRepository } from "../types/course";

export class CourseMongoRepository implements ICourseRepository {
    async findAll() {
        return CourseModel.find().populate('users', 'name lastName email')
    }

    async findById(id: string) {
        return CourseModel.findById(id).populate('users', 'name lastName email')
    }

    async create(course: Course) {
        return CourseModel.create(course)
    }

    async update(id: string, course: Course) {
        return CourseModel.findByIdAndUpdate(id, course, { new: true })
    }

    async registerUser(id: string, registerCourse: RegisterCourse) {
        let user = await UserModel.findOne({ email: registerCourse.email })
        if (!user) {
            user = await UserModel.create(registerCourse)
        }
        await CourseModel.updateOne({ _id: id }, { $addToSet: { users: user._id } })
    }
}
