import { Entity, PrimaryGeneratedColumn, Column, ManyToMany, JoinTable } from "typeorm";
import { User } from "./user.pg.entity";

@Entity()
export class Course {
    @PrimaryGeneratedColumn()
    id!: number

    @Column()
    name!: string

    @Column()
    description!: string

    @ManyToMany(() => User, (user) => user.courses)
    @JoinTable({
        name: 'user_course',
    })
    users!: User[]
}