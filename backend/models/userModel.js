import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: { type: String, required: true },
    phone: { type: String, required: true },
    address: { type: String, required: true },
    // 0 = user, 1 = admin
    role: { type: Number, default: 0 },
  },
  {
    timestamps: true,
    // Never send the password hash to the client
    toJSON: {
      transform: (doc, ret) => {
        delete ret.password;
        return ret;
      },
    },
  },
);

export default mongoose.model("users", userSchema);
