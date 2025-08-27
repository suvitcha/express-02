import mongoose from "mongoose";

export const connectMongo = async (uri = process.env.MONGO_URI) => {
  if (!uri) throw new Error("missing mongo");
  mongoose.connection.on("connection", () => {
    console.log("Connected to MongoDB");
  });

  mongoose.connection.on("err", () => {
    console.error("Mongo connection error");
  });

  mongoose.connection.on("disconnected", () => {
    console.warn("Mongo disconnected");
  });

  try {
    await mongoose.connect(uri);
  } catch (err) {
    console.error("initial mongodb", err);
    throw err;
  }
};
