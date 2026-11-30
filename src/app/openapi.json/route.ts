import specification from "../../../docs/openapi.json";

export const dynamic = "force-static";

export function GET(): Response {
  return Response.json(specification);
}
