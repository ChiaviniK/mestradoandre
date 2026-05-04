# 🏥 TCC André: App Gamificado de IAM para Enfermagem

Este é um aplicativo gamificado construído com **React Native (Expo)**, focado no ensino prático sobre **Infarto Agudo do Miocárdio (IAM)** para estudantes de enfermagem. O objetivo é engajar o aluno através de um sistema de níveis (XP), missões interativas, conquistas desbloqueáveis e um ranking global.

## 🚀 Tecnologias Utilizadas

- **[React Native](https://reactnative.dev/)** + **[Expo](https://expo.dev/)**: Framework principal para o desenvolvimento mobile multiplataforma (iOS e Android) e Web.
- **[Expo Router](https://docs.expo.dev/router/introduction/)**: Sistema de navegação baseado em arquivos (semelhante ao Next.js).
- **[AsyncStorage](https://react-native-async-storage.github.io/async-storage/)**: Para a persistência local do progresso do usuário (XP, Nível e Conquistas).
- **[Expo Linear Gradient](https://docs.expo.dev/versions/latest/sdk/linear-gradient/)**: Para criar interfaces visualmente atraentes (UI+).
- **[Vercel](https://vercel.com/)**: Preparado para hospedagem estática da versão web do app.

## 📱 Funcionalidades Principais

- **Dashboard do Plantonista**: Visão geral do progresso, nível atual e XP restante para subir de nível.
- **Módulos de Estudo**: Conteúdo didático cobrindo desde a fisiopatologia do IAM, passando pelo protocolo MONA, até a leitura de ECG Básico.
- **Quizzes Interativos**: Cenários clínicos onde o aluno ganha XP por acertos.
- **Conquistas (Badges)**: Medalhas exclusivas desbloqueadas ao completar marcos no aprendizado (ex: *Mestre do MONA*).
- **Ranking (Leaderboard)**: Quadro de líderes simulado para comparar o progresso com outros estudantes.

## 🛠️ Como Executar Localmente

### Pré-requisitos
- [Node.js](https://nodejs.org/en/) instalado na sua máquina.
- [Expo Go](https://expo.dev/client) instalado no seu celular (para testes mobile).

### Passo a Passo

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/ChiaviniK/mestradoandre.git
   cd mestradoandre
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm start
   ```

4. **Para rodar no Celular:**
   Abra o app **Expo Go** no seu celular e escaneie o QR Code exibido no terminal.

5. **Para rodar na Web:**
   Pressione `w` no terminal onde o Expo está rodando, ou execute:
   ```bash
   npm run web
   ```

## 🌐 Como Fazer o Deploy no Vercel (Versão Web)

O projeto já está configurado com um `vercel.json` e script de build nativo para o Vercel.
1. Acesse o [Vercel](https://vercel.com/) e crie um novo projeto.
2. Importe este repositório do GitHub.
3. O Vercel detectará automaticamente as configurações de build (`npm run build` -> `expo export`).
4. Clique em **Deploy**. Sua aplicação estará online em poucos minutos!

## 📄 Estrutura do Projeto

```text
├── app/                  # Rotas da aplicação (Expo Router)
│   ├── (tabs)/           # Abas principais (Dashboard, Módulos, Ranking, Conquistas)
│   ├── quiz/             # Rotas dinâmicas para os cenários clínicos
│   └── _layout.tsx       # Layout raiz e definição de temas
├── components/           # Componentes de UI reaproveitáveis (Card, Badge, ProgressBar)
├── constants/            # Cores do tema (UI+), Tipografia e Dados Simulados (MockData)
├── context/              # GameContext para gerenciar o estado global (XP, Nível, Conquistas)
└── vercel.json           # Configuração de redirecionamento para o deploy Web
```
