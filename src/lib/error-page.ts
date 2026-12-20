export function renderErrorPage(): string {
  return `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="utf-8" />
    <title>Esta página não carregou</title>
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="robots" content="noindex" />
    <style>
      body { font: 17px/1.6 system-ui, sans-serif; background: #fbf7f0; color: #171214; display: grid; place-items: center; min-height: 100vh; margin: 0; padding: 1.5rem; }
      main { max-width: 30rem; text-align: center; }
      a { display: inline-block; margin-top: 1rem; padding: .8rem 1.6rem; border-radius: 999px; background: #171214; color: #fff; text-decoration: none; }
    </style>
  </head>
  <body><main><h1>Esta página não carregou</h1><p>Houve um problema do nosso lado. Tente novamente em instantes.</p><a href="/">Ir para o início</a></main></body>
</html>`;
}
