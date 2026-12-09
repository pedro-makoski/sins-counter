# Sins Counter

Olá, meu amigo católico. Espero que você esteja muito bem!!!

Bem, eu Pedro Makoski, tenho um problema muito sério que imagino que muitos tenham: "Esquematizar a preparação para a confissão", para quem não sabe é altamente recomendável ter três coisas para um pecado no momento da confissão:

- **Arrependimento**: isto é, vontade de não cometer mais esse pecado.
- **O pecado em si**: sem muita firula e sem desculpas, apenas o pecado
- **Quantas vezes cometeu ele**: esse é o mais díficil. Pois controlar algo em uma quantidade absurda de tempo é muito complexo.

Por isso surge esse sistema, que apelidei _horrivelmente_ de Sins Counter, "Contador de pecados" em inglês. Que tem como objetivo ajudar você a fazer os seus exames de consciência e de quebra receber uma pontuação em XP e prêmios pelas vezes que você venceu seu pecado.

## Como foi criado

O sistema foi criado usando o sistema de inteligência artificial Antigravity do Google, por questões de facilidade e velocidade. O sistema em si usa a linguagem _Typescript_ com o framework _Next.js_. Para salvar os dados, foi usado o _localstorage_ do navegador para não precisar deixar as coisas caras com um servidor e banco de dados.

## Como usá-lo

Execute na pasta mais adequada, na primeira vez:

```sh
mkdir sins-counter
cd sins-counter
git clone https://github.com/pedro-makoski/sins-counter.git .
npm install
npm run build
npm start
```

E depois, nas próximas execute apenas:

```sh
cd sins-counter
npm start
```

Ou rode a rota no navegador que está disponível na home do repositório.

## Agradecimentos

Agradeço usuário <a href="https://pixabay.com/pt/users/voicebosch-30143949/?utm_source=link-attribution&utm_medium=referral&utm_campaign=music&utm_content=172193">Otto</a> da <a href="https://pixabay.com/sound-effects//?utm_source=link-attribution&utm_medium=referral&utm_campaign=music&utm_content=172193">Pixabay</a>, que disponibilizou um som que servirá como base para uma página do sistema.
