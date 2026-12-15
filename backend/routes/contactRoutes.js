import express from "express";
import { body } from "express-validator";
import rateLimit from "express-rate-limit";
import { submitContact } from "../controllers/contactController.js";

const router = express.Router();

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  message: {
    success: false,
    message: "Too many requests. Please try again later.",
  },
});

router.post(
  "/",
  contactLimiter,

  [
    body("name")
      .isString()
      .bail()
      .trim()
      .isLength({ min: 2, max: 100 })
      .withMessage("Please enter a valid name."),

    body("email")
      .isString()
      .bail()
      .trim()
      .isLength({ max: 254 })
      .isEmail()
      .withMessage("Please enter a valid email address."),


    body("phone")
      .isString()
      .withMessage("Phone number is required.")
      .bail()
      .trim()
      .matches(/^[6-9]\d{9}$/)
      .withMessage("Please enter a valid 10-digit mobile number."),
      
    body("message")
      .isString()
      .bail()
      .trim()
      .isLength({ min: 10, max: 2000 })
      .withMessage("Message must be between 10 and 2000 characters."),
  ],

  submitContact
);

export default router;