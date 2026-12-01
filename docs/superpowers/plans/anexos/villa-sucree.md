# Villa Sucreê: links para os tours (antes da troca do site)

Conferido em 01/12/2026 em https://www.villasucree.com.br/web/ (página das lojas).

**Como usam os tours:** são **links** "Ver loja", que abrem em nova aba (`target="_blank"`). Não há `<iframe>`: nenhum tour está embutido na página. Os links estão numa lista em JavaScript (`LOJAS`) e todos apontam para o domínio antigo.

| Loja | Endereço usado no link |
|---|---|
| Matriz (Vergueiro) | `https://estudiomanuia360.com.br/villasucree_vergueiro/index.htm` |
| Plínio | `https://estudiomanuia360.com.br/villasucree_plinio/index.htm` |
| Jardim Botânico | `https://estudiomanuia360.com.br/villasucree_jardimbotanico/index.htm` |
| Parque Raya | `https://estudiomanuia360.com.br/villasucree_parqueraya/index.htm` |
| Wladimir Meirelles | `https://estudiomanuia360.com.br/villasucree_wladimirmeirelles/index.htm` |
| Vergueiro | `https://estudiomanuia360.com.br/villasucree_vergueiro/index.htm` |
| Presidente Vargas | `https://estudiomanuia360.com.br/villasucree_presidentevargas/index.htm` |
| Mosteiro | `https://estudiomanuia360.com.br/villasucree_mosteiro/index.htm` |
| Portugal | `https://estudiomanuia360.com.br/villasucree_portugal/index.htm` |
| Recreio | `https://estudiomanuia360.com.br/villasucree_acacias/` (barra final, sem `index.htm`) |

A loja Jardim Paulista (`villasucree_jardimpaulista`) não aparece na página.

**Depois da troca (Task 7):**
- Os links continuam funcionando pelo redirecionamento 301 para `https://tours.estudiomanuia360.com.br/<pasta>/index.htm`.
- O link do Recreio, com barra final, depende da regra `/<pasta>/` → `.../index.htm`, que vem antes do splat no `_redirects`.
- Não é preciso avisar a Villa Sucreê. Opcional: sugerir que troquem para os endereços novos, o que economiza um redirecionamento.
