import { getLLMText } from "@/app/(docs)/lib/get-llm-text";
import { source } from "@/app/(docs)/lib/source";

export async function GET() {
  const scan = source.getPages().map(getLLMText);
  const scanned = await Promise.all(scan);

  return new Response(scanned.join("\n\n"));
}
