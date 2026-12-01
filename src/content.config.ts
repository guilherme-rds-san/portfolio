import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Cada estudo de caso é um arquivo .md em src/projetos/.
// Corpo do arquivo: ## Contexto, ## O problema, ## A solução, ## Decisões técnicas, ## Resultados.
const projetos = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/projetos' }),
  schema: z.object({
    ordem: z.number(),
    titulo: z.string(),
    resumo: z.string(),
    papel: z.string(),
    periodo: z.string(),
    stack: z.array(z.string()),
    area: z.string(),
    proprio: z.boolean().default(false),
  }),
});

export const collections = { projetos };
