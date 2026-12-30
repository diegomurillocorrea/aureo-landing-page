import { cacheLife } from "next/cache";
import { connection } from "next/server";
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

export type Catalog = {
  bills: Service[];
  games: Service[];
  /** Categorías de los recibos, listas para leerse en una frase. */
  categories: string[];
};

/** Nombres más naturales para la frase; las demás salen como están en la base. */
const CATEGORY_LABELS: Record<string, string> = {
  "agua potable": "agua",
  "luz electrica": "luz",
  telefonia: "teléfono",
};

/**
 * Lo que hay en la base en este momento: se consulta en cada visita.
 * Si la base no responde, usa la última copia guardada.
 * Requiere la función `get_public_services`.
 */
export async function getServices(): Promise<Catalog> {
  await connection();
  try {
    return toCatalog(await fetchRows());
  } catch (error) {
    console.error("No se pudieron leer los servicios:", error);
    return getServicesSnapshot().catch(() => toCatalog([]));
  }
}

/**
 * Copia guardada, para mostrar algo de inmediato mientras llega lo actual.
 * Se renueva cada minuto.
 */
export async function getServicesSnapshot(): Promise<Catalog> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 60, expire: 60 * 60 * 24 * 7 });

  try {
    return toCatalog(await fetchRows());
  } catch (error) {
    // Con la página ya publicada, fallar conserva la última copia buena.
    // Al compilar o en desarrollo no hay copia previa: queda vacía.
    const live =
      process.env.NODE_ENV === "production" &&
      process.env.NEXT_PHASE !== "phase-production-build";
    if (live) throw error;
    console.warn("No se pudieron leer los servicios:", error);
    return toCatalog([]);
  }
}

function toCatalog(rows: Row[]): Catalog {
  const isGame = (row: Row) =>
    row.category_name?.replace(/\s/g, "").toLowerCase() === GAMES_CATEGORY;
  const bills = rows.filter((row) => !isGame(row));

  const categories = bills.flatMap(({ category_name }) => {
    const name = category_name?.trim().toLowerCase();
    if (!name) return [];
    const plain = name.normalize("NFD").replace(/\p{Diacritic}/gu, "");
    return CATEGORY_LABELS[plain] ?? name;
  });

  return {
    bills: bills.map(toService),
    games: rows.filter(isGame).map(toService),
    categories: [...new Set(categories)],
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
    cache: "no-store",
    signal: AbortSignal.timeout(4000),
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
