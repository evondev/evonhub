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
import {
  FEEDBACK_TEXT_MAX_LENGTH,
  keepsLearningOnYoutubeOptions,
  regretsClosingOptions,
  wantsAiYoutubeOptions,
} from "../constants";
import { feedbackFormSchema } from "../schemas";
import { FeedbackFormValues } from "../types";
import { FeedbackChoiceField } from "./feedback-choice-field";

interface FeedbackFormProps {
  onSubmitted: () => void;
  onCancel: () => void;
}

/**
 * Khảo sát đóng web: vẫn học trên YouTube không, có tiếc không, có quan tâm nội
 * dung AI không, kèm lời nhắn gửi Evon. Trả lời một câu là gửi được
 */
export function FeedbackForm({ onSubmitted, onCancel }: FeedbackFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const form = useForm<FeedbackFormValues>({
    resolver: zodResolver(feedbackFormSchema),
    defaultValues: {
      keepsLearningOnYoutube: undefined,
      regretsClosing: undefined,
      wantsAiYoutube: undefined,
      closingMessage: "",
    },
  });

  async function handleSubmit(values: FeedbackFormValues) {
    setIsSubmitting(true);

    try {
      const result = await createFeedback(values);

      if (!result.isSuccess) {
        toast.error(result.message || "Chưa gửi được, thử lại sau nhé");
        return;
      }

      toast.success("Cảm ơn bạn đã trả lời!");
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
          name="keepsLearningOnYoutube"
          render={({ field }) => (
            <FormItem className="flex flex-col gap-2 space-y-0">
              <FeedbackChoiceField
                name="keepsLearningOnYoutube"
                question="evonhub.dev đóng và dời khóa học qua YouTube, bạn vẫn sẽ ủng hộ và học khóa của mình chứ?"
                options={keepsLearningOnYoutubeOptions}
                value={field.value}
                onChange={field.onChange}
              />
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="regretsClosing"
          render={({ field }) => (
            <FeedbackChoiceField
              name="regretsClosing"
              question="Bạn có tiếc nuối khi nền tảng này đóng không?"
              options={regretsClosingOptions}
              value={field.value}
              onChange={field.onChange}
            />
          )}
        />

        <FormField
          control={form.control}
          name="wantsAiYoutube"
          render={({ field }) => (
            <FeedbackChoiceField
              name="wantsAiYoutube"
              question="Mình sẽ làm nội dung về AI trên YouTube, bạn có quan tâm không?"
              options={wantsAiYoutubeOptions}
              value={field.value}
              onChange={field.onChange}
            />
          )}
        />

        {/* Câu tự gõ tách khỏi ba câu bấm chọn bằng một đường kẻ */}
        <FormField
          control={form.control}
          name="closingMessage"
          render={({ field }) => (
            <FormItem className="flex flex-col gap-2 space-y-0 border-t border-border pt-6">
              <FormLabel className="text-sm font-medium text-foreground">
                Bạn có muốn nhắn nhủ gì cho mình không?
              </FormLabel>
              <FormControl>
                <Textarea
                  {...field}
                  rows={3}
                  maxLength={FEEDBACK_TEXT_MAX_LENGTH}
                  placeholder="Viết gì cũng được, mình đọc hết…"
                  className="block min-h-24 resize-y border-border-strong bg-surface px-3 py-2.5 text-base font-normal !leading-6 text-foreground placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary/15 md:text-sm"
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
