import specification from "../../../openapi.json";

export function GET(): Response {
  return Response.json(specification);
}
