import { Entity, ManyToMany, PrimaryGeneratedColumn } from "typeorm";
import { Course } from "./course.pg.entity";
import { User } from "./user.pg.entity";

@Entity()
export class UserCourse {
    @PrimaryGeneratedColumn()
    id!: number

    @ManyToMany(() => Course)
    courseId!: number

    @ManyToMany(() => User)
    userId!: number
}