import { string } from 'better-auth';
import mongoose,{Schema, Document} from 'mongoose';
 

export interface IColumn extends Document{
name: string;
boardId: mongoose.Types.ObjectId;
order:number;
tasks: mongoose.Types.ObjectId[];
createdAt: Date;
updatedAt: Date;
}

const ColumnSchema = new Schema<IColumn>({
    name: {
        type : String,
        required: true
    },
    boardId: {
        type: mongoose.Types.ObjectId,
        required: true,
        index:true,
        ref: 'Board'
    },
    order: {
        type: Number,
        required: true,
        default:0,
    },
    tasks: [
        {
            type: mongoose.Types.ObjectId,
            ref: 'JobApplication'
        }
    ]
},
{
    timestamps: true
}
)

export default  mongoose.models.Column || mongoose.model<IColumn>('Column',ColumnSchema )