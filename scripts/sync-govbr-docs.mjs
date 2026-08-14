import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const WBC_BASE_URL =
  process.env.GOVBR_WBC_BASE_URL ??
  "https://webcomponent-ds.estaleiro.serpro.gov.br";

const VERSION = process.env.GOVBR_DOCS_VERSION;
const CHANNEL = process.env.GOVBR_DOCS_CHANNEL ?? "stable";

const OUTPUT_DIR = path.resolve(
  process.cwd(),
  "skills/govbr-design-system/references/generated"
);

function getFiles() {
  // Exemplo:
  // GOVBR_DOCS_VERSION=2.1.1 npm run sync:govbr
  if (VERSION) {
    return {
      index: `llms-${VERSION}.txt`,
      full: `llms-full-${VERSION}.txt`,
    };
  }

  // GOVBR_DOCS_CHANNEL=next npm run sync:govbr
  if (CHANNEL === "next") {
    return {
      index: "llms-next.txt",
      full: "llms-full-next.txt",
    };
  }

  // padrão: versão estável atual
  return {
    index: "llms.txt",
    full: "llms-full.txt",
  };
}

async function fetchText(url, retries = 3) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    const controller = new AbortController();

    const timeout = setTimeout(() => {
      controller.abort();
    }, 30_000);

    try {
      console.log(`→ Baixando ${url}`);

      const response = await fetch(url, {
        signal: controller.signal,
        headers: {
          "User-Agent": "govbr-design-system-agent-skill",
          Accept: "text/plain,text/markdown,*/*",
        },
      });

      if (!response.ok) {
        throw new Error(
          `HTTP ${response.status} ${response.statusText}`
        );
      }

      return await response.text();
    } catch (error) {
      if (attempt === retries) {
        throw error;
      }

      console.warn(
        `  Falha na tentativa ${attempt}/${retries}. Tentando novamente...`
      );

      await new Promise((resolve) =>
        setTimeout(resolve, attempt * 1000)
      );
    } finally {
      clearTimeout(timeout);
    }
  }
}

async function save(filename, content) {
  const filepath = path.join(OUTPUT_DIR, filename);

  await writeFile(filepath, content, "utf8");

  console.log(`✓ Salvo em ${filepath}`);
}

async function main() {
  console.log("Sincronizando documentação GovBR-DS...\n");

  await mkdir(OUTPUT_DIR, {
    recursive: true,
  });

  const files = getFiles();

  const indexUrl = `${WBC_BASE_URL}/${files.index}`;
  const fullUrl = `${WBC_BASE_URL}/${files.full}`;

  const [indexContent, fullContent] = await Promise.all([
    fetchText(indexUrl),
    fetchText(fullUrl),
  ]);

  await save("wbc-llms.txt", indexContent);
  await save("wbc-llms-full.txt", fullContent);

  const sources = `# Fontes oficiais GovBR-DS

> Este arquivo é gerado automaticamente.
> Não edite manualmente.

## Design System

https://www.gov.br/ds

Documentação oficial de design, padrões, fundamentos visuais,
componentes e acessibilidade do Padrão Digital de Governo.

## Web Components

https://webcomponent-ds.estaleiro.serpro.gov.br/

Documentação técnica da implementação GovBR-DS Web Components.

## Acessibilidade

https://www.gov.br/ds/acessibilidade

Diretrizes oficiais de acessibilidade do Padrão Digital de Governo.

## Componentes

https://www.gov.br/ds/components/visao-geral

Diretrizes de design e uso dos componentes.

## Desenvolvimento

https://www.gov.br/ds/como-comecar/fluxo-dev

Orientações oficiais para desenvolvimento utilizando GovBR-DS.

## Documentação para IA

${fullUrl}

Documentação técnica consolidada destinada ao consumo por
assistentes de inteligência artificial.
`;

  await save("official-sources.md", sources);

  const metadata = {
    generatedAt: new Date().toISOString(),
    channel: CHANNEL,
    version: VERSION ?? null,
    sources: {
      llms: indexUrl,
      llmsFull: fullUrl,
      designSystem: "https://www.gov.br/ds",
      accessibility: "https://www.gov.br/ds/acessibilidade",
      components: "https://www.gov.br/ds/components/visao-geral",
      development: "https://www.gov.br/ds/como-comecar/fluxo-dev",
    },
  };

  await save(
    "sync-meta.json",
    JSON.stringify(metadata, null, 2)
  );

  console.log("\n✓ Sincronização concluída.");
}

main().catch((error) => {
  console.error("\n✗ Erro ao sincronizar documentação GovBR-DS:");
  console.error(error);

  process.exit(1);
});
