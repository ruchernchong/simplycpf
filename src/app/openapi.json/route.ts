import specification from "../../../docs/openapi.json";

export function GET(): Response {
  return Response.json(specification);
}
