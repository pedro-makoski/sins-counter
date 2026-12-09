# Documentação do Sins Counter

Esta documentação apresenta todas as funcionalidades do **Sins Counter**, explicando como cada tela funciona e como os dados, cálculos de progresso e ferramentas de preparação para a confissão operam no sistema.

## Índice

1. [Boas-vindas e Perfil](#1-boas-vindas-e-perfil)
2. [Home (Painel Inicial)](#2-home-painel-inicial)
3. [Gestão de Pecados](#3-gestão-de-pecados)
4. [Exame de Consciência](#4-exame-de-consciência)
5. [Preparação para a Confissão](#5-preparação-para-a-confissão)
6. [Ajuda na Tentação](#6-ajuda-na-tentação)
7. [Sistema de XP, Níveis e Recompensas Semanais](#7-sistema-de-xp-níveis-e-recompensas-semanais)
8. [Exportar e Importar Dados (Backup)](#8-exportar-e-importar-dados-backup)
9. [Armazenamento e Privacidade](#9-armazenamento-e-privacidade)

---

## 1. Boas-vindas e Perfil

- **Rota:** `/`
- No primeiro acesso, o sistema solicita apenas o seu nome para personalizar a experiência.
- Não há criação de conta nem envio de informações para servidores externos.
- Você pode alterar seu nome a qualquer momento usando o botão **Alterar nome** no rodapé do menu lateral.

---

## 2. Home (Painel Inicial)

- **Rota:** `/home`

A tela inicial reúne um resumo do seu progresso e atalhos para as principais áreas do sistema:

- **Progresso do Jogador:** mostra seu nível atual, barra de evolução, XP total acumulado, quantidade de exames de consciência concluídos e total de recompensas semanais conquistadas. Um resumo compacto do seu nível e XP também fica sempre visível no menu lateral.
- **Atalhos rápidos:** cartões de acesso direto para **Exame de consciência** e **Pecados**.
- **Recompensas Semanais:** exibe as conquistas já desbloqueadas e o andamento (em dias) para o próximo marco semanal de cada pecado difícil.
- **Streak dos Pecados Difíceis:** gráfico comparativo entre a sua sequência atual de dias sem cometer cada pecado marcado como difícil e o seu maior recorde pessoal, além de indicadores gerais (total de pecados difíceis, melhor *streak* atual e maior recorde geral).

---

## 3. Gestão de Pecados

- **Rotas:** `/pecados` (listagem) e `/pecados/[id]` (detalhes)

### Listagem e Cadastro (`/pecados`)

- **Cadastro de pecados:** permite cadastrar novos pecados informando o nome e marcando opcionalmente a opção **Se é Difícil**.
- **Sugestões pré-definidas:** ao digitar o nome de um novo pecado, o sistema exibe sugestões de pecados comuns para agilizar o cadastro, já sugerindo se costuma ser classificado como difícil.
- **Validação de duplicidade:** impede o cadastro de dois pecados com o mesmo nome.
- **Busca e filtros:** pesquise pecados pelo nome e filtre a lista por **Todos**, **Difíceis** ou **Comuns**.
- **Edição e exclusão:** edite nome e dificuldade ou exclua um pecado com diálogo de confirmação.

### Página Individual do Pecado (`/pecados/[id]`)

Cada pecado possui uma página própria com informações detalhadas:

- **Classificação de dificuldade:** chave rápida para alternar entre **Difícil de resolver** e **Comum**.
- **Botão "Ajude na tentação":** leva diretamente à tela de orações voltada para aquele pecado.
- **Cartão de Streak:** exibe quantos dias consecutivos você está sem cometer o pecado e qual é o seu recorde.
- **Recompensas Semanais do Pecado:** exibido para pecados difíceis, mostrando as medalhas conquistadas e o progresso até a próxima semana limpa.
- **Gráfico Mensal:** acompanha a evolução da quantidade de ocorrências do pecado nos últimos 12 meses.
- **Resumo e Histórico:** exibe o total de registros no histórico, o total de ocorrências acumuladas e a lista cronológica de registros vinculados aos seus exames de consciência (com data, quantidade de vezes e anotações).

---

## 4. Exame de Consciência

- **Rotas:** `/exame` (central de exames) e `/exame/[id]` (exame específico)

### Central de Exames (`/exame`)

- **Exame de hoje:** cria o exame do dia atual ou abre o exame já iniciado.
- **Registrar dia anterior:** permite selecionar uma data passada para criar ou consultar um exame retroativo.
- **Preparar para a confissão:** abre o resumo consolidado de todos os exames ativos (detalhado na seção seguinte).
- **Histórico de exames:** lista os exames ativos ordenados do mais recente para o mais antigo, mostrando o número de pecados e ocorrências registrados em cada um.

### Tela do Exame (`/exame/[id]`)

- **Registro de pecados do dia:** adicione pecados cometidos no dia, informe a quantidade de vezes e, se desejar, escreva uma descrição ou observação sobre o ocorrido. É possível ajustar a quantidade, editar a descrição ou remover o registro.
- **Reflexão e sugestões de melhorias em Markdown:**
  - Editor com **salvamento automático** para escrever sua reflexão diária e propósitos de melhoria.
  - Barra de ferramentas com atalhos para títulos, negrito, itálico, listas, checklists (`- [ ]`) e citações.
  - Botão **Inserir modelo** com um roteiro pronto de reflexão e propósitos para o dia seguinte.
  - Modo **Visualizar** para ler o texto formatado em Markdown.
- **Conclusão do exame:** ao finalizar o exame de hoje, clique para concluí-lo e receber a contabilização de XP e eventuais recompensas semanais desbloqueadas em um modal de resumo. Exames de dias anteriores são considerados concluídos automaticamente.

---

## 5. Preparação para a Confissão

- **Acesso:** botão **Preparar para a confissão** na tela `/exame`.

Esta funcionalidade resolve o principal desafio antes de ir ao confessionário: saber exatamente quais pecados foram cometidos e quantas vezes cada um aconteceu desde a última confissão.

- **Relatório consolidado:** soma automaticamente todas as ocorrências de cada pecado registradas nos seus exames de consciência ativos, exibindo o total de exames, de pecados distintos e de ocorrências.
- **Baixar relatório (`.txt`):** permite baixar um arquivo de texto organizado com a lista de pecados e suas respectivas contagens para consulta antes da confissão.
- **Me Confessar:** encerra o ciclo atual após a confissão, arquivando (expirando) os exames ativos com uma animação visual na lista. Os exames deixam de aparecer na preparação para a próxima confissão, enquanto o histórico geral nos pecados, o XP e as recompensas conquistadas permanecem preservados.

---

## 6. Ajuda na Tentação

- **Rota:** `/tentacao/[id]`
- **Acesso:** botão **Ajude na tentação** na página de detalhes de qualquer pecado (`/pecados/[id]`).

Criada para momentos em que você precisa de apoio imediato para resistir a uma tentação:

- **Orações recomendadas:** exibe orações católicas completas, priorizando automaticamente aquelas mais relacionadas ao pecado selecionado.
- **Vitória sobre a tentação:** ao clicar em **Resolvido**, o sistema celebra a superação da tentação com uma animação de confetes e um efeito sonoro comemorativo, redirecionando você de volta para a Home.

---

## 7. Sistema de XP, Níveis e Recompensas Semanais

O sistema inclui elementos de gamificação para incentivar a constância no combate aos pecados marcados como **Difícil de resolver**:

- **XP diário:** ao concluir um exame de consciência (ou para exames de dias anteriores), cada pecado difícil que **não** foi cometido naquele dia garante **+25 XP**.
- **Recompensas semanais:** a cada **7 dias** consecutivos sem cometer um pecado difícil, você desbloqueia uma recompensa semanal com **+100 XP** de bônus:
  - **Semana 1 (7 dias):** *Marco da Perseverança* — Bronze
  - **Semana 2 (14 dias):** *Escudo da Constância* — Prata
  - **Semana 3 (21 dias):** *Força Interior* — Ouro
  - **Semana 4 (28 dias):** *Vitória do Mês* — Diamante
  - **Semana 5 em diante:** *Mestre da Virtude • Semana N* — Diamante
- **Evolução de nível:** a cada **200 XP** acumulados, você avança para o próximo nível.

---

## 8. Exportar e Importar Dados (Backup)

- **Rota:** `/export-import`

Como os dados ficam salvos apenas no navegador, o sistema oferece ferramentas completas de backup e restauração:

- **Exportar Dados:** gera e baixa um arquivo `.json` contendo todos os seus registros (perfil, XP, pecados, históricos, exames e recompensas).
- **Importar Dados:** permite clicar para escolher ou arrastar e soltar (*drag and drop*) um arquivo `.json` exportado anteriormente. O sistema valida a estrutura do arquivo antes de substituir os dados locais e sincroniza automaticamente as recompensas.

---

## 9. Armazenamento e Privacidade

- Todos os dados do **Sins Counter** são armazenados exclusivamente no `localStorage` do seu navegador.
- Nenhuma informação pessoal, pecado ou reflexão é enviada para servidores externos.
- Lembre-se de exportar periodicamente seu backup em `.json` caso troque de navegador, dispositivo ou limpe os dados do navegador.

---

[← Voltar para o README](../README.md)
