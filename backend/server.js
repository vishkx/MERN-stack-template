import app from "./app.js";
import { connectDB } from "./config/db.js";

const PORT = process.env.PORT || 3000;

if (!process.env.JWT_SECRET) {
  console.warn("JWT_SECRET is not set, so login won't work yet.");
}

try {
  await connectDB();
} catch (error) {
  console.error(`Couldn't connect to MongoDB: ${error.message}`);
  process.exit(1);
}

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
