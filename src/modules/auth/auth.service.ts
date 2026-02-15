import bcrypt from "bcryptjs";
import { AppError } from "../../core/errors/AppError";
import { User } from "../../models/user.model";
import { generateAccessToken, generateRefreshToken } from "../../utils/jwt";

/**
 * Register new user
 */
export const registerUser = async (data: {
  name: string;
  email: string;
  password: string;
}) => {
  const existingUser = await User.findOne({ email: data.email });

  if (existingUser) {
    throw new AppError(
      "User already exists",
      409,
      "USER_ALREADY_EXISTS"
    );
  }

  const hashedPassword = await bcrypt.hash(data.password, 10);

  const user = await User.create({
    name: data.name,
    email: data.email,
    password: hashedPassword
  });

  return user;
};

/**
 * Login user
 */
export const loginUser = async (
  email: string,
  password: string
) => {
  const user = await User.findOne({ email });

  if (!user) {
    throw new AppError(
      "Invalid email or password",
      401,
      "INVALID_CREDENTIALS"
    );
  }

  const isPasswordValid = await bcrypt.compare(
    password,
    user.password
  );

  if (!isPasswordValid) {
    throw new AppError(
      "Invalid email or password",
      401,
      "INVALID_CREDENTIALS"
    );
  }

  const accessToken = generateAccessToken({
    id: user._id,
    email: user.email
  });

  const refreshToken = generateRefreshToken({
    id: user._id
  });

  user.refreshToken = refreshToken;
  await user.save();

  return {
    accessToken,
    refreshToken,
    user: {
      id: user._id,
      name: user.name,
      email: user.email
    }
  };
};
