import { assignmentProcessing } from "../../models/assignmentProcessingSchema.js";

export async function getPendingAssignments(){

     const pendingAssignments =  await assignmentProcessing.find({aiStatus: "PENDING" , submissionStatus: false});

     return pendingAssignments
     
}