import { Entity, PrimaryGeneratedColumn, Column, ManyToMany } from "typeorm";
import { Course } from "./course.pg.entity";

@Entity()
export class User {
    @PrimaryGeneratedColumn()
    id!: number

    @Column()
    name!: string

    @Column()
    lastName!: string

    @Column()
    email!: string

    @ManyToMany(() => Course, (course) => course.users)
    courses!: Course[]
}