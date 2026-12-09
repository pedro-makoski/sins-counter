# Sins Counter

Olá, meu amigo católico! Espero que você esteja muito bem!

Bem, eu, Pedro Makoski, tenho um problema muito sério que imagino que muitos também tenham: "esquematizar a preparação para a confissão". Para quem não sabe, é altamente recomendável ter três coisas para cada pecado no momento da confissão:

- **Arrependimento**: isto é, vontade de não cometer mais esse pecado.
- **O pecado em si**: sem muita firula e sem desculpas, apenas o pecado.
- **Quantas vezes o cometeu**: esse é o mais difícil, pois controlar algo ao longo de um período muito grande de tempo é muito complexo.

Por isso surge este sistema, que apelidei _horrivelmente_ de **Sins Counter** ("Contador de pecados", em inglês), cujo objetivo é ajudar você a fazer os seus exames de consciência e, de quebra, receber uma pontuação em XP e prêmios pelas vezes em que venceu seus pecados.

## Como foi criado

O projeto foi criado usando a inteligência artificial Antigravity, do Google, por questões de facilidade e velocidade. Ele utiliza a linguagem _TypeScript_ com o framework _Next.js_. Para salvar os dados, foi usado o _localStorage_ do navegador, evitando os custos de manter um servidor e um banco de dados.

## Como usá-lo

Na primeira vez, execute os comandos abaixo na pasta mais adequada:

```sh
mkdir sins-counter
cd sins-counter
git clone https://github.com/pedro-makoski/sins-counter.git .
npm install
npm run build
npm start
```

Depois, nas próximas vezes, execute apenas:

```sh
cd sins-counter
npm start
```

Ou acesse diretamente no navegador o endereço disponível na página inicial do repositório.

## Agradecimentos

Agradeço ao usuário <a href="https://pixabay.com/pt/users/voicebosch-30143949/?utm_source=link-attribution&utm_medium=referral&utm_campaign=music&utm_content=172193">Otto</a>, do <a href="https://pixabay.com/sound-effects//?utm_source=link-attribution&utm_medium=referral&utm_campaign=music&utm_content=172193">Pixabay</a>, que disponibilizou um som usado como base em uma das páginas do sistema.

## Documentação

Para conhecer em detalhes cada funcionalidade do sistema, acesse a [Documentação de Funcionalidades](./docs/DOCUMENTACAO.md).
