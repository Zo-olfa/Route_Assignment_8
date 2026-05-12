import { ObjectId } from "mongodb";
import { MongoDB } from "../../db/connection.js";

// 7. Insert a new log into the logs collection. (0.5 Grade)
export const createSingleLogService = async (req, res) => {
  try {
    const { book_id = "6a01f51059231f0a00f51df4", action = "borrowed" } = req.body || {};

    const createdLog = await MongoDB.collection("logs").insertOne({
      book_id: ObjectId.createFromHexString(book_id),
      action,
    });

    return res.status(200).json({
      status: "success",
      message: "Log Created Successfully!!",
      data: createdLog,
    });
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Internal Server Error!!",
      msg: error.message,
      error,
    });
  }
};
