import { EmailCreatePage } from "@/modules/email/pages";
import { EMAIL_RECIPIENT_QUERY_KEY } from "@/shared/constants/email.constants";

export interface EmailCreatePageRootProps {
  searchParams: Record<string, string | string[] | undefined>;
}

export default function EmailCreatePageRoot({
  searchParams,
}: EmailCreatePageRootProps) {
  const recipientParam = searchParams[EMAIL_RECIPIENT_QUERY_KEY];
  const defaultRecipient =
    typeof recipientParam === "string" ? recipientParam.trim() : "";

  return <EmailCreatePage defaultRecipient={defaultRecipient} />;
}
