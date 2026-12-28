import { readFile } from "node:fs/promises";
import path from "node:path";

/**
 * Đọc nguyên văn một prompt trong public/prompts. Chỉ gọi ở server: trang dựng
 * tĩnh nên file được đọc một lần lúc build, sửa file .md thì build lại.
 */
export async function readPromptFile(fileName: string) {
  const promptFilePath = path.join(
    process.cwd(),
    "public",
    "prompts",
    fileName,
  );

  return readFile(promptFilePath, "utf8");
}
