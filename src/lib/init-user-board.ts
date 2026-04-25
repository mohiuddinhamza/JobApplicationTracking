import connectDB from "./db";
import { Board,Column } from "../models";


export const initializeUserBoard = async (userId: string)=>{
    try{
        await connectDB();
        // Check if the default board already exists for the user
        const board = await Board.findOne({
            userId,
            name: "My Job Applications"
        })
        if(board){
            return board;
        }
        // Create the default board
        const newBoard = await Board.create({
            name: "My Job Applications",
            userId,
            columns: []
        });
        // Create default columns
        const defaultColumns = ["Applied", "Interviewing", "Offered", "Rejected"];

        // create the columns and push their IDs
        const columnIds: string[] = [];
        for(let i=0; i<defaultColumns.length; i++){
            const column = await Column.create({
                name: defaultColumns[i],
                boardId: newBoard._id,
                order: i,
                tasks: []
            });
            columnIds.push(column._id);
        }
        // Assign the collected IDs to the board
        newBoard.columns = columnIds;
        

        await newBoard.save();
        return newBoard;


    }
    catch(error){
        console.error("Failed to connect to database:", error);
        throw new Error("Database connection failed");
    }
}