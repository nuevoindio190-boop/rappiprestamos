import app from "./src/app.js";

const port = Number(process.env.PORT ?? 8080);

if (!process.env.VERCEL) {
  app.listen(port, () => {
    console.log(`Server On (${port})`);
  });
}

export default app;
