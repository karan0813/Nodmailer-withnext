"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";

const contactInquirySchema = z.object({
  name: z.string().min(1, "Name is required"),
  school: z.string().optional(),
  standard: z.string().optional(),
  stream: z.string().optional(),
  course: z.string().optional(),
  contact: z.string().min(10, "Contact number must be at least 10 digits"),
  address: z.string().optional(),
});

type ContactInquiry = z.infer<typeof contactInquirySchema>;

interface EmailResponse {
  success: boolean;
  message: string;
}

export function Contact() {
  const { toast } = useToast();

  const form = useForm<ContactInquiry>({
    resolver: zodResolver(contactInquirySchema),
    defaultValues: {
      name: "",
      school: "",
      standard: undefined,
      stream: undefined,
      course: "",
      contact: "",
      address: "",
    },
  });

  const contactMutation = useMutation({
    mutationFn: async (data: ContactInquiry) => {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Failed to send inquiry");
      }

      return response.json() as Promise<EmailResponse>;
    },
    onSuccess: (data) => {
      toast({
        title: "Success!",
        description: data.message,
        variant: "default",
      });
      form.reset();
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to send inquiry. Please try again.",
        variant: "destructive",
      });
      console.error("Contact form error:", error);
    },
  });

  const onSubmit = (data: ContactInquiry) => {
    contactMutation.mutate(data);
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Address",
      content: ["123 Education Street", "Learning District, City - 123456"],
    },
    {
      icon: Phone,
      title: "Phone",
      content: ["+91 98765 43210", "+91 87654 32109"],
    },
    {
      icon: Mail,
      title: "Email",
      content: ["sejallgoyall@gmail.com", "info@thepillars.edu"],
    },
    {
      icon: Clock,
      title: "Hours",
      content: ["Mon - Sat: 9:00 AM - 7:00 PM", "Sunday: 10:00 AM - 4:00 PM"],
    },
  ];

  return (
    <div className="py-16 bg-muted">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1
            className="text-3xl md:text-4xl font-bold mb-4 text-foreground"
            data-testid="text-contact-title"
          >
            Get In Touch
          </h1>
          <p
            className="text-xl text-muted-foreground max-w-3xl mx-auto"
            data-testid="text-contact-description"
          >
            Ready to start your educational journey? Contact us for more
            information or to schedule a visit.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card data-testid="card-contact-form">
            <CardContent className="p-8">
              <h2
                className="text-2xl font-bold mb-6 text-card-foreground"
                data-testid="text-form-title"
              >
                Inquiry Form
              </h2>

              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onSubmit)}
                  className="space-y-6"
                  data-testid="form-contact"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Name *</FormLabel>
                          <FormControl>
                            <Input {...field} data-testid="input-name" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="school"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>School</FormLabel>
                          <FormControl>
                            <Input {...field} data-testid="input-school" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="standard"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Standard</FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            value={field.value}
                          >
                            <FormControl>
                              <SelectTrigger data-testid="select-standard">
                                <SelectValue placeholder="Select Standard" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="8th">8th</SelectItem>
                              <SelectItem value="9th">9th</SelectItem>
                              <SelectItem value="10th">10th</SelectItem>
                              <SelectItem value="11th">11th</SelectItem>
                              <SelectItem value="12th">12th</SelectItem>
                              <SelectItem value="Other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="stream"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Stream</FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            value={field.value}
                          >
                            <FormControl>
                              <SelectTrigger data-testid="select-stream">
                                <SelectValue placeholder="Select Stream" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="Science">Science</SelectItem>
                              <SelectItem value="Commerce">Commerce</SelectItem>
                              <SelectItem value="Arts">Arts</SelectItem>
                              <SelectItem value="Foundation">
                                Foundation
                              </SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="course"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Course Interested</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          value={field.value}
                        >
                          <FormControl>
                            <SelectTrigger data-testid="select-course">
                              <SelectValue placeholder="Select Course" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="NEET-UG">NEET-UG</SelectItem>
                            <SelectItem value="JEE Main + Advanced">
                              JEE Main + Advanced
                            </SelectItem>
                            <SelectItem value="Foundation Course">
                              Foundation Course
                            </SelectItem>
                            <SelectItem value="Commerce">Commerce</SelectItem>
                            <SelectItem value="CUET">CUET</SelectItem>
                            <SelectItem value="PUCET">PUCET</SelectItem>
                            <SelectItem value="Other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="contact"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Contact Number *</FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            placeholder="Enter 10-digit mobile number"
                            data-testid="input-contact"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="address"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Address</FormLabel>
                        <FormControl>
                          <Textarea
                            {...field}
                            rows={4}
                            placeholder="Enter your address"
                            data-testid="textarea-address"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button
                    type="submit"
                    className="w-full"
                    disabled={contactMutation.isPending}
                    data-testid="button-submit-contact"
                  >
                    {contactMutation.isPending ? "Sending..." : "Send Inquiry"}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            <Card data-testid="card-contact-info">
              <CardContent className="p-8">
                <h2
                  className="text-2xl font-bold mb-6 text-card-foreground"
                  data-testid="text-contact-info-title"
                >
                  Contact Information
                </h2>

                <div className="space-y-6">
                  {contactInfo.map((info, index) => (
                    <div
                      key={info.title}
                      className="flex items-start space-x-4"
                      data-testid={`contact-info-${index}`}
                    >
                      <div className="bg-primary/10 p-3 rounded-lg">
                        <info.icon className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3
                          className="font-semibold text-card-foreground"
                          data-testid={`contact-info-title-${index}`}
                        >
                          {info.title}
                        </h3>
                        {info.content.map((line, lineIndex) => (
                          <p
                            key={lineIndex}
                            className="text-muted-foreground"
                            data-testid={`contact-info-content-${index}-${lineIndex}`}
                          >
                            {line}
                          </p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Map Placeholder */}
            <Card data-testid="card-map">
              <CardContent className="p-8">
                <h3
                  className="text-xl font-bold mb-4 text-card-foreground"
                  data-testid="text-map-title"
                >
                  Find Us
                </h3>
                <div
                  className="bg-muted rounded-lg h-64 flex items-center justify-center"
                  data-testid="map-placeholder"
                >
                  <p className="text-muted-foreground">
                    Google Maps Integration
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
