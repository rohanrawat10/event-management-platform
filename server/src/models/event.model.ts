
import mongoose, { Document, Schema } from "mongoose";

export interface IEvent extends Document {
  organization: mongoose.Types.ObjectId;
  title: string;
  description?: string;
  bannerImage?: string;
  location?: string;
  startDate: Date;
  endDate: Date;
  registrationDeadline?: Date;
  status: "draft" | "published" | "completed";
}

const eventSchema = new Schema<IEvent>(
  {
    organization: {
      type: Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      default: "",
    },
    bannerImage: {
      type: String,
      default: "",
    },
    location: {
      type: String,
      default: "",
    },
    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
      required: true,
    },
    registrationDeadline: {
      type: Date,
    },
    status: {
      type: String,
      enum: ["draft", "published", "completed"],
      default: "draft",
    },
  },
  {
    timestamps: true,
  }
);

const Event = mongoose.model<IEvent>("Event", eventSchema);

export default Event;
