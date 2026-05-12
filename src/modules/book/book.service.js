import { MongoDB } from "../../db/connection.js";

// 5. Insert one document into the books collection. (0.5 Grade)
export const createSingleBookService = async (req, res) => {
  try {
    const createdBook = await MongoDB.collection("books").insertOne(req.body);

    return res.status(200).json({
      status: "success",
      message: "Single Book Created Successfully!!",
      data: createdBook,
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

// 6. Insert multiple documents into the books collection with at least three records. (0.5 Grade)
export const createMultipleBooksService = async (req, res) => {
  try {
    const books = req.body || [];
    const createdBooks = await MongoDB.collection("books").insertMany(books);

    return res.status(200).json({
      status: "success",
      message: `${createdBooks.insertedCount} Books Created Successfully!!`,
      data: createdBooks,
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

// 8. Update the book with title “Future” change the year to be 2022. (0.5 Grade)
export const updateSingleBookByTitleService = async (req, res) => {
  try {
    const { title } = req.params;
    const updatedBook = await MongoDB.collection("books").updateOne(
      { title },
      {
        $set: {
          year: 2022,
        },
      },
    );

    return res.status(200).json({
      status: "success",
      message: `Book With Title '${title}' Updated Successfully!!`,
      data: updatedBook,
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

// 9. Find a Book with title “Brave New World”. (0.5 Grade)
export const getSingleBookByTitleService = async (req, res) => {
  try {
    const { title } = req.query || {};
    const foundBook = await MongoDB.collection("books").findOne({ title });
    if (!foundBook) {
      return res.status(404).json({
        status: "error",
        message: `Book With Title '${title}' Not Found!!`,
      });
    }

    return res.status(200).json({
      status: "success",
      message: "Book Retrieved Successfully!!",
      data: foundBook,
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

// 10. Find all books published between 1990 and 2010. (0.5 Grade)
export const searchBooksByYearService = async (req, res) => {
  try {
    const { from = 1990, to = 2010 } = req.query || {};
    const foundBooks = await MongoDB.collection("books")
      .find({
        year: {
          $gte: Number(from),
          $lte: Number(to),
        },
      })
      .toArray();

    if (foundBooks.length === 0) {
      return res.status(404).json({
        status: "error",
        message: `Books Between '${from}' & '${to}' Not Found!!`,
      });
    }

    return res.status(200).json({
      status: "success",
      message: "Books Retrieved Successfully!!",
      data: foundBooks,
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

// 11. Find books where the genre includes "Science Fiction".(0.5 Grade)
export const searchBooksByGenresService = async (req, res) => {
  try {
    const { genre = "Science Fiction" } = req.query || {};
    const foundBooks = await MongoDB.collection("books")
      .find({
        genres: {
          $in: [genre],
        },
      })
      .toArray();

    if (foundBooks.length === 0) {
      return res.status(404).json({
        status: "error",
        message: `Books in '${genre}' Genres Not Found!!`,
      });
    }

    return res.status(200).json({
      status: "success",
      message: "Books Retrieved Successfully!!",
      data: foundBooks,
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

// 12. Skip the first two books, limit the results to the next three, sorted by year in descending order. (0.5 Grade)
export const getBooksSortedByYearService = async (_, res) => {
  try {
    const foundBooks = await MongoDB.collection("books")
      .find({})
      .skip(2)
      .limit(3)
      .sort({ year: -1 })
      .toArray();

    if (foundBooks.length === 0) {
      return res.status(404).json({
        status: "error",
        message: "Books Not Found!!",
      });
    }

    return res.status(200).json({
      status: "success",
      message: "Books Retrieved Successfully!!",
      data: foundBooks,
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

// 13. Find books where the year field stored as an integer. (0.5 Grade)
export const getBooksWithIntegerYearService = async (_, res) => {
  try {
    const foundBooks = await MongoDB.collection("books")
      .find({
        year: {
          $type: "int",
        },
      })
      .toArray();

    if (foundBooks.length === 0) {
      return res.status(404).json({
        status: "error",
        message: "Books With Integer Year Not Found!!",
      });
    }

    return res.status(200).json({
      status: "success",
      message: "Books Retrieved Successfully!!",
      data: foundBooks,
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

// 14. Find all books where the genres field does not include any of the genres "Horror" or "Science Fiction". (0.5 Grade)
export const searchBooksByNotIncludedGenresService = async (req, res) => {
  try {
    const { genres = ["Science Fiction", "Horror"] } = req.query || {};
    const foundBooks = await MongoDB.collection("books")
      .find({
        genres: {
          $nin: genres,
        },
      })
      .toArray();

    if (foundBooks.length === 0) {
      return res.status(404).json({
        status: "error",
        message: `Books in '${genre}' Genres Not Found!!`,
      });
    }

    return res.status(200).json({
      status: "success",
      message: "Books Retrieved Successfully!!",
      data: foundBooks,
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

// 15. Delete all books published before 2000. (0.5 Grade)
export const deleteBooksByPublishedYearService = async (req, res) => {
  try {
    const { year = 2000 } = req.query || {};
    const deletedBooks = await MongoDB.collection("books").deleteMany({
      $or: [
        { year: { $lt: Number(year), $type: "int" } },
        { year: { $lt: String(year), $type: "string" } },
      ],
    });

    if (deletedBooks.deletedCount === 0) {
      return res.status(404).json({
        status: "error",
        message: "No Books Found!!",
      });
    }

    return res.status(200).json({
      status: "success",
      message: `${deletedBooks.deletedCount} Books Deleted Successfully!!`,
      data: deletedBooks,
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

// 16. Using aggregation Functions, Filter books published after 2000 and sort them by year descending. (0.5 Grade)
export const aggregateBooksSortedByPublishedYearService = async (_, res) => {
  try {
    const foundBooks = await MongoDB.collection("books")
      .aggregate([
        {
          $match: {
            year: {
              $gte: 2000,
              $type: "int",
            },
          },
        },
        { $sort: { year: -1 } },
      ])
      .toArray();

    if (foundBooks.length === 0) {
      return res.status(404).json({
        status: "error",
        message: "Books Not Found!!",
      });
    }

    return res.status(200).json({
      status: "success",
      message: "Books Retrieved Successfully!!",
      data: foundBooks,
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

// 17. Using aggregation functions, Find all books published after the year 2000. For each matching book, show only the title, author, and year fields. (0.5 Grade)
export const aggregateBooksProjectedAndFilteredService = async (_, res) => {
  try {
    const foundBooks = await MongoDB.collection("books")
      .aggregate([
        {
          $match: {
            year: {
              $gte: 2000,
              $type: "int",
            },
          },
        },
        { $project: { _id: 0, title: 1, author: 1, year: 1 } },
      ])
      .toArray();

    if (foundBooks.length === 0) {
      return res.status(404).json({
        status: "error",
        message: "Books Not Found!!",
      });
    }

    return res.status(200).json({
      status: "success",
      message: "Books Retrieved Successfully!!",
      data: foundBooks,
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

// 18. Using aggregation functions,break an array of genres into separate documents. (0.5 Grade)
export const aggregateBooksGroupByGenresService = async (_, res) => {
  try {
    const foundBooks = await MongoDB.collection("books")
      .aggregate([{ $unwind: "$genres" }, { $project: { _id: 0, title: 1, genres: 1 } }])
      .toArray();

    if (foundBooks.length === 0) {
      return res.status(404).json({
        status: "error",
        message: "Books Not Found!!",
      });
    }

    return res.status(200).json({
      status: "success",
      message: "Books Retrieved Successfully!!",
      data: foundBooks,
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

// 19. Using aggregation functions, Join the books collection with the logs collection. (1 Grade)
export const aggregateBooksJoinedByLogsService = async (_, res) => {
  try {
    const foundRecords = await MongoDB.collection("logs")
      .aggregate([
        {
          $lookup: {
            from: "books",
            localField: "book_id",
            foreignField: "_id",
            as: "book_details",
          },
        },
        {
          $project: { _id: 0, book_id: 0, book_details: { _id: 0, genres: 0 } },
        },
      ])
      .toArray();

    if (foundRecords.length === 0) {
      return res.status(404).json({
        status: "error",
        message: "Records Not Found!!",
      });
    }

    return res.status(200).json({
      status: "success",
      message: "Records Retrieved Successfully!!",
      data: foundRecords,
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
