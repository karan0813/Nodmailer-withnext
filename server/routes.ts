import type { Express } from "express";
import { createServer, type Server } from "http";
import { contactInquirySchema, type EmailResponse } from "@shared/schema";
import { sendEmail, formatContactInquiryEmail } from "./services/email";

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form submission endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      // Validate request body
      const validatedData = contactInquirySchema.parse(req.body);
      
      // Format email
      const emailParams = formatContactInquiryEmail(validatedData);
      
      // Send email
      const emailSent = await sendEmail(emailParams);
      
      if (emailSent) {
        const response: EmailResponse = {
          success: true,
          message: "Thank you for your inquiry! We will contact you soon."
        };
        res.json(response);
      } else {
        const response: EmailResponse = {
          success: false,
          message: "Sorry, there was an error sending your message. Please try again."
        };
        res.status(500).json(response);
      }
    } catch (error) {
      console.error("Contact form error:", error);
      const response: EmailResponse = {
        success: false,
        message: "Please check your input and try again."
      };
      res.status(400).json(response);
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
