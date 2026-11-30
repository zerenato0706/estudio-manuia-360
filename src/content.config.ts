import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { validarCultura, validarProjeto } from './lib/regras';

/** Aplica as regras de src/lib/regras.ts: o build falha se alguma for violada. */
function aplicar<T>(regra: (data: T) => string[]) {
  return (data: T, ctx: z.RefinementCtx) => {
    for (const message of regra(data)) ctx.addIssue({ code: 'custom', message });
  };
}

const foto = (image: () => z.ZodType) =>
  z.object({
    src: image(),
    alt: z.string().min(10, 'Escreva um texto alternativo descritivo (mínimo 10 caracteres).'),
    legenda: z.string().optional(),
  });

const culturas = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/culturas' }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        /** Título para o Google, quando "Fotografia de <cultura> em Ribeirão Preto" não servir. */
        seoTitle: z.string().optional(),
        description: z.string().min(50),
        ordem: z.number(),
        publicado: z.boolean(),
        capa: image(),
        fotos: z.array(foto(image)),
      })
      .superRefine(aplicar(validarCultura)),
});

const projetos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projetos' }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        titleEn: z.string().optional(),
        status: z.enum(['publicado', 'em-producao']),
        resumo: z.string(),
        description: z.string().min(50),
        ordem: z.number(),
        capa: image().optional(),
        ficha: z
          .object({
            autora: z.string(),
            traducao: z.string(),
            fotografia: z.string(),
            editora: z.string(),
            cidade: z.string(),
            ano: z.number(),
            paginas: z.number(),
            isbnPapel: z.string(),
            isbnEbook: z.string(),
          })
          .optional(),
        fotos: z.array(foto(image)),
      })
      .superRefine(aplicar(validarProjeto)),
});

const tours = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/tours' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      setor: z.enum(['agro', 'industria', 'comercio', 'turismo', 'instituicao']),
      descricao: z.string(),
      tourPath: z.string().regex(/^[a-z0-9_]+$/),
      /** Capa opcional: sem ela, o cartão mostra só o nome. */
      capa: image().optional(),
      ordem: z.number(),
    }),
});

const diario = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/diario' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string().min(50),
      data: z.coerce.date(),
      capa: image(),
      fotos: z.array(foto(image)),
      rascunho: z.boolean().default(false),
    }),
});

export const collections = { culturas, projetos, tours, diario };
