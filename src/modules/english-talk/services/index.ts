import {
  ENGLISH_TALK_FEED_URL,
  ENGLISH_TALK_REVALIDATE_SECONDS,
} from "../constants";
import type { EnglishTalkVideo } from "../types";
import { parseEnglishTalkFeed } from "../utils";

/** null khi YouTube lỗi, để trang báo lỗi thay vì nói "chưa có video" */
export async function fetchEnglishTalkVideos(): Promise<
  EnglishTalkVideo[] | null
> {
  try {
    const response = await fetch(ENGLISH_TALK_FEED_URL, {
      next: { revalidate: ENGLISH_TALK_REVALIDATE_SECONDS },
    });

    if (!response.ok) return null;

    return parseEnglishTalkFeed(await response.text());
  } catch (error) {
    console.error("fetchEnglishTalkVideos", error);

    return null;
  }
}
