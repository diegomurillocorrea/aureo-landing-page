import { cacheLife } from "next/cache";
import { retouchedLogos } from "./retouched-logos";

export type Service = { id: string; name: string; logo: string | null };

type Row = {
  id: string;
  name: string;
  category_name: string | null;
  image_bucket: string | null;
  image_path: string | null;
};

const GAMES_CATEGORY = "videojuegos";

/**
 * Servicios no bloqueados, tal como están en la base de Aureo.
 * Se vuelven a consultar cada minuto. Requiere la función `get_public_services`.
 */
export async function getServices(): Promise<{
  bills: Service[];
  games: Service[];
}> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 60, expire: 60 * 60 * 24 * 7 });

  let rows: Row[] = [];
  try {
    rows = await fetchRows();
  } catch (error) {
    // Con la página ya publicada, fallar conserva la última lista buena.
    // Al compilar o en desarrollo no hay lista previa: se muestra sin logos.
    const live =
      process.env.NODE_ENV === "production" &&
      process.env.NEXT_PHASE !== "phase-production-build";
    if (live) throw error;
    console.warn("No se pudieron leer los servicios:", error);
  }

  const isGame = (row: Row) =>
    row.category_name?.replace(/\s/g, "").toLowerCase() === GAMES_CATEGORY;

  return {
    bills: rows.filter((row) => !isGame(row)).map(toService),
    games: rows.filter(isGame).map(toService),
  };
}

async function fetchRows(): Promise<Row[]> {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) {
    throw new Error("Faltan SUPABASE_URL y SUPABASE_PUBLISHABLE_KEY");
  }

  const response = await fetch(`${url}/rest/v1/rpc/get_public_services`, {
    headers: { apikey: key },
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) {
    throw new Error(`Supabase respondió ${response.status}: ${await response.text()}`);
  }
  return response.json();
}

function toService({ id, name, image_bucket, image_path }: Row): Service {
  if (!image_bucket || !image_path) return { id, name, logo: null };

  const file = image_path.split("/").pop() ?? "";
  return {
    id,
    name,
    logo:
      retouchedLogos[file] ??
      `${process.env.SUPABASE_URL}/storage/v1/object/public/${image_bucket}/${image_path}`,
  };
}
