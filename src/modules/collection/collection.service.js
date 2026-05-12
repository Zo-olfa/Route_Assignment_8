import { MongoDB } from "../../db/connection.js";

// 1. Create an explicit collection named “books” with a validation rule to ensure that each document has a non-empty “title” field. (0.5 Grade)
export const createExplicitBooksCollection = async (_, res) => {
  try {
    await MongoDB.createCollection("books", {
      validator: {
        $and: [{ title: { $type: "string", $ne: "" } }],
      },
    });

    return res.status(200).json({
      status: "success",
      message: "Books Collection Created Successfully!!",
      data: { ok: 1 },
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

// 2. Create an implicit collection by inserting data directly into a new collection named “authors”. (0.5 Grade)
export const createImplicitAuthorsCollection = async (req, res) => {
  try {
    // name: "Author 1", nationality: "British"
    const { name = "Author 1", nationality = "British" } = req.body || {};
    const createdAuthor = await MongoDB.collection("authors").insertOne({ name, nationality });

    return res.status(200).json({
      status: "success",
      message: "Author Modal Created Successfully and Document Inserted Successfully!!",
      data: createdAuthor,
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

// 3. Create a capped collection named “logs” with a size limit of 1MB. (0.5 Grade)
export const createCappedLogsCollection = async (_, res) => {
  try {
    await MongoDB.createCollection("logs", {
      capped: true,
      size: 1024 * 1024,
      validator: {
        $and: [{ book_id: { $type: "objectId", $ne: "" } }],
      },
    });

    return res.status(200).json({
      status: "success",
      message: "Logs Capped Collection Created Successfully!!",
      data: { ok: 1 },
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

// 4. Create an index on the books collection for the title field. (0.5 Grade)
export const createIndexOnBooksCollectionService = async (_, res) => {
  try {
    const createdIndex = await MongoDB.collection("books").createIndex({ title: 1 });

    return res.status(200).json({
      status: "success",
      message: "Index For Books Title Created Successfully!!",
      data: { createdIndex },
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
