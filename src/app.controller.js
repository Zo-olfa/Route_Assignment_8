import { connectToDatabase } from "./db/connection.js";
import { bookRouter } from "./modules/book/index.book.js";
import { collectionRouter } from "./modules/collection/index.collection.js";
import { logRouter } from "./modules/log/index.log.js";

export const bootstrap = async (app, express) => {
  app.use(express.json());

  // Connect to the database
  await connectToDatabase();

  // Handle other routes
  app.use("/api/v1/collections", collectionRouter);
  app.use("/api/v1/books", bookRouter);
  app.use("/api/v1/logs", logRouter);

  // Handle undefined routes
  app.all("/*dummy", (req, res) => {
    return res.status(404).json({
      status: "error",
      message: "Route Handler Not Found!!",
    });
  });
};
