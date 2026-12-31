# Revisão Factual Datada — Registro

Apêndice de verificação do ensaio *O Quantum da Impressão Monetária* (edições PT/EN/ES).
Regra do projeto: só citações reais e verificáveis; número que não pôde ser verificado na rodada é **marcado** — nunca afirmado.

## Rodada de 31 de dezembro de 2026

Coleta e conferência realizadas em **2026-12-31**, diretamente nas páginas oficiais das fontes, salvo indicação em contrário.

| Nota | Fonte primária | Resultado da conferência (coleta: 2026-12-31) |
|---|---|---|
| 1 | BCB, *Estatísticas Monetárias e de Crédito* (nota de 28 dez. 2026, posição nov/2026) | **Verificado exato** para base monetária (R$ 442,3 bi — série BCB: 442.340,506 milhões), M1 (R$ 665,7 bi — 665,66 bi) e M2 (R$ 7,9 tri — 7.936,30 bi), conferidos nas séries do BCB republicadas (CEIC/FXMacroData). **Marcado:** o piso "M4 acima de R$ 15 tri" não foi reconfirmado número a número nesta rodada; fica para a próxima rodada de revisão. |
| 2 | IMF (perdas quase fiscais do Zimbábue) e UK House of Commons Library, *Research Briefing CBP-12211* (set. 2026) | Citação textual/histórica de registro; sem número institucional único reconferido nesta rodada. |
| 3 | Registro técnico `CVE-2010-5139` (incidente de 15 ago. 2010, bloco 74.638) | Registro técnico consolidado; não reconferido nesta rodada. |
| 4 | Federal Reserve Bank of Richmond, *The Counterfeiting Weapon* (Econ Focus, 2012) | Citação histórica de registro; não reconferida nesta rodada. |
| 5 | *Die Fälscher* (2007), dir. Stefan Ruzowitzky | Referência cinematográfica; sem número institucional. |
| 6 | Bank of England, *Our History — Wartime banknote forgeries* | **Verificado exato** nesta data (conferência da rodada de 31 dez. 2026): quase 9 milhões de notas, £134 milhões, mais de 10% em circulação, fio metálico em 1940, suspensão de denominações acima de £5 em 1943. |
| 7 | Congressional Research Service, *North Korean Counterfeiting of U.S. Currency* (RL33324, 2006/2009) | Citação de registro; não reconferida nesta rodada. |
| 8 | CNN Brasil (jun. 2021), dados oficiais do BCB sobre terceirização | **Marcado:** link não reverificado nesta rodada (a ferramenta de leitura bloqueou o domínio); nenhuma afirmação nova depende dele. |
| 9 | Banco de Portugal / *Banco de Portugal v Waterlow & Sons Ltd* (House of Lords, 1932) | Caso histórico de registro; não reconferido nesta rodada. |
| 10 | *The Guardian* (7 set. 2010), caso De La Rue / Serious Fraud Office | **Marcado:** link não reverificado nesta rodada (a ferramenta de leitura bloqueou o domínio); citação textual mantida como registro de 2010. |
| 11 | Kroll Associates / USAID, *Scoping Report on Missing Liberian Banknotes* (mar. 2019) | Números (LRD 15,506 bi impressos; LRD 10,146 bi injetados) **não reconferidos número a número nesta rodada** — marcados para a próxima rodada de revisão. |
| 12 | BCE, comunicado de 27 fev. 2026 (pr260227) e comunicado anual anterior de 21 fev. 2025 (pr250221) | **Verificado exato:** 444.000 notas falsas retiradas em 2025 (14 por milhão; €20+€50 ≈ 80%) no comunicado de 2026; 554.000 em 2024 confirmado no comunicado de 21 fev. 2025. A nota de rodapé foi ajustada nesta rodada para citar os dois comunicados. |
| 13 | Board of Governors of the Federal Reserve System, *Estimating the Volume of Counterfeit U.S. Currency in Circulation*, IFDP nº 1404 | **CORRIGIDO nesta rodada.** O ensaio descrevia o estudo como "publicado em julho de 2026"; a página oficial mostra cabeçalho **February 2025**, DOI **10.17016/IFDP.2025.1404** e *"Last Update: July 02, 2026"* — julho/2026 é a atualização da página, não a publicação. Valores verificados exatos: no máximo ~US$ 30 milhões (~1 em 40.000), provável ~US$ 15 milhões (~1 em 80.000). Correção aplicada nas três edições e no README. |
| 14 | BCB, Portal de Dados Abertos — falsificações por ano e por estado (Departamento do Meio Circulante) | **Link atualizado nesta rodada:** a página do conjunto antigo anuncia descontinuação e indica o conjunto sucessor (*Estatística das Falsificações por Ano e Unidade de Federação*); as três edições agora apontam para o sucessor. **Marcado:** o acumulado histórico ("mais de 10 milhões de unidades") não foi recalculado a partir do conjunto nesta rodada. |
| 15 | BCB, *Análise de cédula suspeita* (página oficial de orientações) | **Verificado:** página oficial ativa nesta data; regra conforme o texto (sem reembolso no comércio comum; responsabilidade do banco quando comprovada a dispensação em caixa eletrônico da instituição). |

## Paridade estrutural PT/EN/ES (conferida em 2026-12-31)

- 40 identificadores únicos por edição; 35 comuns às três (todo o aparato `fn1`–`fn15`/`ref1`–`ref15` e âncoras compartilhadas); 5 âncoras de seção localizadas por edição (nomes de seção no idioma de cada edição).
- Âncoras internas íntegras nas três edições (mesma lógica do `site-check.yml`, executada localmente nesta rodada e no CI).

## Próxima rodada de revisão

- Reconfirmar número a número: piso do M4 (nota 1) e valores da auditoria Kroll (nota 11).
- Reverificar os links das notas 8 e 10 por canal que alcance os domínios.
- Recalcular o acumulado histórico da nota 14 a partir do conjunto sucessor do BCB.
