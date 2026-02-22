import { Schema, model } from "mongoose";

const CourseSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    },
    users: {
        type: [Schema.Types.ObjectId],
        ref: 'User'
    }
})

export const CourseModel = model('Course', CourseSchema)