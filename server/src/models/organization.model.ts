import mongoose from "mongoose";
import mongooses,{Schema,Document} from "mongoose";

export interface IOrganization extends Document{
    name:string;
    email:string;
    phone:string;
    password:string;
    logo?:string;
    description?:string;
}

const organizationSchema = new Schema<IOrganization>(
    {
        name:{
            type:String,
            required:true,
            trim:true,
        },

email:{
    type:String,
    required:true,
    unique:true,
    lowercase:true,
    trim:true,
},

 phone:{
    type:String,
    required:true,
    trim:true,

 },
 password:{
    type:String,
    required:true,
    select:false,
 },
 logo:{
    type:String,
    default:"",
 },
 description:{
    type:String,
    default:"",
 }

    },
    {
        timestamps:true,
    }
);

const Organization = mongoose.model<IOrganization>(
            "Organization",
            organizationSchema
);
export default Organization;