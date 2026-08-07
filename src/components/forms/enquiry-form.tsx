"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  enquirySchema,
  type EnquiryFormData,
} from "@/lib/validations";

interface EnquiryFormProps {
  variant?: "hero" | "compact";
  className?: string;
}

export function EnquiryForm({ variant = "hero", className }: EnquiryFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<EnquiryFormData>({
    resolver: zodResolver(enquirySchema),
  });

  const onSubmit = async (data: EnquiryFormData) => {
    await new Promise((resolve) => setTimeout(resolve, 800));
    console.info("Enquiry submitted:", data);
    setSubmitted(true);
    reset();
    setTimeout(() => setSubmitted(false), 5000);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <CheckCircle2 className="mb-4 h-12 w-12 text-beryl-green" />
        <h3 className="text-lg font-medium text-beryl-text">Thank You!</h3>
        <p className="mt-2 text-sm text-beryl-muted">
          We&apos;ll get back to you within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className={className}
    >
      {variant === "hero" && (
        <div className="mb-6">
          <h3 className="text-lg font-medium text-beryl-text">
            Quick Enquiry
          </h3>
          <p className="mt-1 text-sm text-beryl-muted">
            Get a free consultation within 24 hours
          </p>
        </div>
      )}

      <div className="space-y-4">
        <div>
          <Label htmlFor="enquiry-name">Name</Label>
          <Input
            id="enquiry-name"
            placeholder="Your full name"
            className="mt-1.5"
            {...register("name")}
          />
          {errors.name && (
            <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>
          )}
        </div>

        <div>
          <Label htmlFor="enquiry-phone">Phone</Label>
          <Input
            id="enquiry-phone"
            placeholder="+91 98765 43210"
            className="mt-1.5"
            {...register("phone")}
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-500">{errors.phone.message}</p>
          )}
        </div>

        <div>
          <Label htmlFor="enquiry-service">Service</Label>
          <Select onValueChange={(value) => setValue("service", value as EnquiryFormData["service"])}>
            <SelectTrigger className="mt-1.5" id="enquiry-service">
              <SelectValue placeholder="Select a service" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="construction">Construction</SelectItem>
              <SelectItem value="real-estate">Real Estate</SelectItem>
              <SelectItem value="both">Both</SelectItem>
            </SelectContent>
          </Select>
          {errors.service && (
            <p className="mt-1 text-xs text-red-500">{errors.service.message}</p>
          )}
        </div>

        <div>
          <Label htmlFor="enquiry-message">Message</Label>
          <Textarea
            id="enquiry-message"
            placeholder="Tell us about your project..."
            className="mt-1.5"
            {...register("message")}
          />
        </div>

        <Button
          type="submit"
          variant="primary"
          className="w-full"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            "Sending..."
          ) : (
            <>
              Request Consultation
              <Send className="h-4 w-4" />
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
