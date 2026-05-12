import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.DB_URI);

export const MongoDB = client.db(process.env.DB_NAME);

export const connectToDatabase = async () => {
  try {
    await client.connect();
    console.log("Connected To MongoDB Successfully", `\n URI: ${process.env.DB_URI}`);
  } catch (error) {
    console.error("Error Connecting To MongoDB:", error);
  }
};
