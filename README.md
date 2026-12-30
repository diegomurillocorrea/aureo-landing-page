# Aureo, landing page

Página de una sola pantalla para los clientes de Aureo (pago de recibos).

```bash
npm run dev
```

- `lib/site.ts`: número de WhatsApp y dirección de Aureo Games.
- `lib/content.ts`: comisiones, pasos y preguntas.
- `lib/services.ts`: servicios y juegos, leídos de la base de Aureo en cada visita.
- `components/`: una sección por archivo.
- `public/services/` y `public/games/`: versiones recortadas de algunos logos (`lib/retouched-logos.ts`).

## Variables de entorno

Copia `.env.example` a `.env.local` y usa la URL y la clave publicable de Supabase.
La base necesita la función `get_public_services`, creada por la migración
`20261229190000_create_get_public_services.sql` del repositorio `aureo`.
