# NOVA Markets

Aplicacion web responsiva inspirada en el concepto oscuro/neon para detalle de acciones. Incluye busqueda de tickers, grafico interactivo, metricas fundamentales, noticias recientes y portafolio local.

## Ejecutar en local

```bash
npm start
```

Abre `http://localhost:3000`.

## Estructura

- `public/index.html`: pantalla principal de la aplicacion.
- `public/styles/styles.css`: sistema visual oscuro/neon y responsive.
- `public/scripts/app.js`: datos mock, grafico en canvas, busqueda y portafolio.
- `server.js`: servidor HTTP minimo para local y Railway.
- `package.json`: scripts de ejecucion.

## Despliegue en Railway

Railway detecta Node.js y ejecuta:

```bash
npm start
```

El servidor usa `process.env.PORT`, asi que queda listo para publicar.
