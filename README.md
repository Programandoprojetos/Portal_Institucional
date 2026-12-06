# Portal Institucional B.P.M.

Biblioteca digital estática feita com React, TypeScript e Vite. O projeto não contém backend, banco de dados, autenticação, cadastro, avaliações ou integração com bots.

## Executar localmente

```bash
npm install
npm run dev
```

Para gerar a versão de produção, execute `npm run build` e sirva o diretório `dist/` em um host de arquivos estáticos.

## Conteúdo

O manual é editável em `src/content/manual-conduta.md`. Cada título `##` cria um artigo; as categorias aparecem no mapa `categoryFor` em `src/content.ts`. O Código Penal está em `src/content/codigo-penal.md`; os artigos e punições são organizados automaticamente pela interface. A apostila de formação fica em `src/content/apostila-formacao.md`.

O manual, o Código Penal e a apostila recebida estão marcados para revisão administrativa. As indicações de conteúdo revogado no manual foram preservadas. A apostila informa que se baseia em outro regulamento; confirme a origem e a aplicabilidade de todos os procedimentos antes de adotá-los como orientação do B.P.M.

O brasão fornecido está em `public/bpm-crest.png` e pode ser substituído mantendo o mesmo nome de arquivo.
