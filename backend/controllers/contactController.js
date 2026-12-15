import Contact from "../models/Contact.js";
import { validationResult } from "express-validator";
import sendEmail from "../utils/sendEmail.js";

export const submitContact = async (req, res, next) => {
  try {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: errors.array()[0].msg,
      });
    }

   const { name, email, phone, message } = req.body;
    // Save enquiry in MongoDB
    const contact = await Contact.create({
      name,
      email,
      phone,
      message,
    });

    // Send admin notification
    try {
      await sendEmail({
        name: contact.name,
        email: contact.email,
        phone: contact.phone,
        message: contact.message,
      });
    } catch (emailError) {
      console.error(
        "Email notification failed:",
        emailError.code,
        emailError.responseCode
      );
    }

    return res.status(201).json({
      success: true,
      message: "Thank you! Our team will contact you shortly.",
    });
  } catch (error) {
    next(error);
  }
};