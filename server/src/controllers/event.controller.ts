
import { Request, Response } from "express";
import mongoose from "mongoose";
import Event from "../models/event.model.js";

// Create Event
export const createEvent = async (req: Request, res: Response) => {
  try {
    const {
      title,
      description,
      bannerImage,
      location,
      startDate,
      endDate,
      registrationDeadline,
    } = req.body;

    if (!title || !startDate || !endDate) {
      res.status(400).json({
        success: false,
        message: "Title, start date and end date are required",
      });
      return;
    }

    const start = new Date(startDate);
    const end = new Date(endDate);

    if (
      Number.isNaN(start.getTime()) ||
      Number.isNaN(end.getTime()) ||
      end <= start
    ) {
      res.status(400).json({
        success: false,
        message: "Please provide valid event dates",
      });
      return;
    }

    const event = await Event.create({
      organization: req.organizationId,
      title,
      description,
      bannerImage,
      location,
      startDate: start,
      endDate: end,
      registrationDeadline,
    });

    res.status(201).json({
      success: true,
      message: "Event created successfully",
      event,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create event",
    });
  }
};

// Get All Organization Events
export const getOrganizationEvents = async (
  req: Request,
  res: Response
) => {
  try {
    const events = await Event.find({
      organization: req.organizationId,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: events.length,
      events,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch events",
    });
  }
};

// Get Single Event
export const getEventById = async (req: Request, res: Response) => {
  try {
    if (!mongoose.isValidObjectId(req.params.eventId)) {
      res.status(400).json({
        success: false,
        message: "Invalid event ID",
      });
      return;
    }

    const event = await Event.findOne({
      _id: req.params.eventId,
      organization: req.organizationId,
    });

    if (!event) {
      res.status(404).json({
        success: false,
        message: "Event not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      event,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch event",
    });
  }
};

// Update Event
export const updateEvent = async (req: Request, res: Response) => {
  try {
    if (!mongoose.isValidObjectId(req.params.eventId)) {
      res.status(400).json({
        success: false,
        message: "Invalid event ID",
      });
      return;
    }

    const allowedFields = [
      "title",
      "description",
      "bannerImage",
      "location",
      "startDate",
      "endDate",
      "registrationDeadline",
      "status",
    ];

    const updates: Record<string, unknown> = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (updates.startDate && Number.isNaN(new Date(updates.startDate as string).getTime())) {
      res.status(400).json({
        success: false,
        message: "Invalid start date",
      });
      return;
    }

    if (updates.endDate && Number.isNaN(new Date(updates.endDate as string).getTime())) {
      res.status(400).json({
        success: false,
        message: "Invalid end date",
      });
      return;
    }

    if (updates.startDate || updates.endDate) {
      const existingEvent = await Event.findOne({
        _id: req.params.eventId,
        organization: req.organizationId,
      });

      if (!existingEvent) {
        res.status(404).json({
          success: false,
          message: "Event not found",
        });
        return;
      }

      const start = updates.startDate
        ? new Date(updates.startDate as string)
        : existingEvent.startDate;

      const end = updates.endDate
        ? new Date(updates.endDate as string)
        : existingEvent.endDate;

      if (end <= start) {
        res.status(400).json({
          success: false,
          message: "End date must be after start date",
        });
        return;
      }
    }

    const event = await Event.findOneAndUpdate(
      {
        _id: req.params.eventId,
        organization: req.organizationId,
      },
      { $set: updates },
      { new: true, runValidators: true }
    );

    if (!event) {
      res.status(404).json({
        success: false,
        message: "Event not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Event updated successfully",
      event,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update event",
    });
  }
};
