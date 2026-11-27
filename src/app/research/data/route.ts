import dataset from "../../../../research/ray-pilot.json";
import results from "../../../../research/rules-result.json";

import sourceReproduction from "../../../../research/source-reproduction.json";

export const dynamic = "force-static";

export function GET() {
  return Response.json({ dataset, results, sourceReproduction });
}
