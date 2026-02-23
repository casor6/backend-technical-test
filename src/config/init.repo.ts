import { AppDataSource } from "./database.pg";
import { Course } from "../models/course.pg.entity";
import { User } from "../models/user.pg.entity";
import { CoursePgRepository } from "../repositories/course.pg.repository";
import { CourseMongoRepository } from "../repositories/course.mongo.repository";
import { env } from "./env";

export function initRepo() {
    if (env.DB_TYPE === 'mongo') {
        return new CourseMongoRepository();
    }
    if (!AppDataSource.isInitialized) {
        throw Object.assign(new Error("Postgres not connected"), { status: 503 });
    }
    const courseRepo = AppDataSource.getRepository(Course);
    const userRepo = AppDataSource.getRepository(User);
    return new CoursePgRepository(courseRepo, userRepo);
}