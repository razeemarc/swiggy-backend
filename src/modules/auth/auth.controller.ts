import { Request, Response } from "express";
import { catchAsync } from "../../core/utils/catchAsync";
import * as authService from "./auth.service";

/**
 * Register Controller
 */
export const register = catchAsync(
  async (req: Request, res: Response) => {
    const user = await authService.registerUser(req.body);

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });
  }
);

/**
 * Login Controller
 */
export const login = catchAsync(
  async (req: Request, res: Response) => {
    const { email, password } = req.body;

    const result = await authService.loginUser(
      email,
      password
    );

    res.status(200).json({
      success: true,
      message: "Login successful",
      data: result
    });
  }
);
