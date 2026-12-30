# Fluxo Acelerador — Apocalipse (corpo e pernas: velocidade)

Base aberta: GitHub Actions + actions/deploy-pages (sem instalar nada, sem pagar nada).
Tudo interligado por K-ONECTOR / KOD Conector; cada funcao fica no repo da dona, aqui so o que acelera.
Sem token/chave neste repo: token/APIs vivem so no cofre do aparelho.

## Gatilhos
1. Push dispara
2. Checkout pega arquivos
3. Configure Pages prepara
4. Upload empacota
5. Deploy publica
6. Concorrencia evita trava
7. K-ONECTOR ligando tudo
8. Reconhecer pedido
9. Fila por prioridade
10. Token do cofre (so no aparelho/cofre, nunca no repo)
11. Conferir erro antes
12. Postar no repo certo
13. Avisar no index
14. Reconhecer IA responsavel
15. Evitar duplicar arquivo
16. Nao mexer no original
17. Versao unica nas tres
18. Cache limpo ao abrir
19. Midia pesada sob demanda
20. Tentar de novo se falhar
21. Registro do que fez
22. Prioridade faz agora
23. Voltar atras se der erro
24. Acesso direto ja permitido pelo dono (sem segredo no repo)
25. KOD + Conector automatico
26. Repositorios se reconhecendo
27. Ponte entre todas as IAs
28. Permissao ja salva no cofre
29. Nao criar arquivo repetido
30. Lembrar sem repetir
31. Escolher pasta certa sozinho
32. Juntar edicoes sem conflito
33. Celular, PC e Escrituario juntos
34. Avisar so quando terminar
35. Reconhecimento/analisador mestre: ler todos os repos/arquivos, evitar e corrigir erros, verificar logicas

## Como funciona
Postou -> push dispara o workflow -> checkout -> configure-pages -> upload-pages-artifact -> deploy-pages publica. Concorrencia em fila (sem cancelar) evita trava/erro. O analisador mestre (acelerador.js) le o manifesto de repos, confere versao unica nas tres, duplicidade e logica antes de postar; se falhar, tenta de novo e registra; rollback = reverter o commit.

Workflow base aberta em `fluxo-acelerador.yml` nesta pasta (GitHub Actions/deploy-pages); ativar movendo para `.github/workflows/` quando a permissao de workflows liberar.
