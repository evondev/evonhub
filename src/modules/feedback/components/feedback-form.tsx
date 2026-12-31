"use client";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { createFeedback } from "../actions";
import { FEEDBACK_TEXT_MAX_LENGTH } from "../constants";
import { feedbackFormSchema } from "../schemas";
import { FeedbackFormValues } from "../types";

interface FeedbackFormProps {
  onSubmitted: () => void;
  onCancel: () => void;
}

/** Một câu tự gõ: muốn học gì, góp ý gì cho kênh YouTube */
export function FeedbackForm({ onSubmitted, onCancel }: FeedbackFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const form = useForm<FeedbackFormValues>({
    resolver: zodResolver(feedbackFormSchema),
    defaultValues: { youtubeWish: "" },
  });

  async function handleSubmit(values: FeedbackFormValues) {
    setIsSubmitting(true);

    try {
      const result = await createFeedback(values);

      if (!result.isSuccess) {
        toast.error(result.message || "Chưa gửi được, thử lại sau nhé");
        return;
      }

      toast.success("Cảm ơn bạn đã góp ý!");
      onSubmitted();
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(handleSubmit)}
        className="mt-6 flex flex-col gap-6"
      >
        <FormField
          control={form.control}
          name="youtubeWish"
          render={({ field }) => (
            <FormItem className="flex flex-col gap-2 space-y-0">
              <FormLabel className="text-sm font-medium text-foreground">
                Bạn muốn học gì, hay góp ý gì cho mình?
              </FormLabel>
              <FormControl>
                <Textarea
                  {...field}
                  rows={4}
                  maxLength={FEEDBACK_TEXT_MAX_LENGTH}
                  placeholder="Ví dụ: Next.js từ cơ bản, làm dự án thực tế, dùng AI để code…"
                  className="block min-h-28 resize-y border-border-strong bg-surface px-3 py-2.5 text-base font-normal !leading-6 text-foreground placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary/15 md:text-sm"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex justify-end gap-3">
          <Button
            type="button"
            variant="secondary"
            onClick={onCancel}
            className="h-11 md:h-10"
          >
            Để sau
          </Button>
          <Button
            type="submit"
            variant="primary"
            isLoading={isSubmitting}
            className="h-11 md:h-10"
          >
            Gửi
          </Button>
        </div>
      </form>
    </Form>
  );
}
