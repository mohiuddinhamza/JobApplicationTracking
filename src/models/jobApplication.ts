import mongoose,{Schema, Document} from 'mongoose';

 

export interface IJobApplication extends Document{
company: string;
position: string;
location: string;
status: string;
order:number;
columnId: mongoose.Types.ObjectId;
boardId: mongoose.Types.ObjectId;
userId: string;
notes?: string;
salary?: string;
jobUrl?: string;
appliedDate?: Date;
tags?: string[];
description?: string;
createdAt: Date;
updatedAt: Date;
}

const JobApplicationSchema = new Schema<IJobApplication>({
    company: {
        type : String,
        required: true
    },
    position: {
        type: String,
        required: true,
    },
    order: {
        type: Number,
        required: true,
        default:0,
    },
    columnId: {
        type: mongoose.Types.ObjectId,
        required: true,
        index:true,
        ref: 'Column'
    },
    boardId: {
        type: mongoose.Types.ObjectId,
        required: true,
        index:true,
        ref: 'Board'
    },
    userId: {
        type: String,
        required: true,
        index:true
        },
    location: {
        type: String,
        required: true,
    },
    status: {
        type: String,
        required: true,
        enum: ['Applied', 'Interviewing', 'Offered', 'Rejected']
    },
    notes: {
        type: String,
    },
    salary: {
        type: String,
    },
    jobUrl: {
        type: String,
    },
    appliedDate: {
        type: Date,
    },
    tags:[
        {
            type: String,
        }
    ],
    description: {
        type: String,
    }
   
},
{
    timestamps: true
}
)

export default  mongoose.models.JobApplication || mongoose.model<IJobApplication>('JobApplication',JobApplicationSchema )