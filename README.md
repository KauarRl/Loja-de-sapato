# Loja de Sapatos 👟

Aplicativo mobile desenvolvido com **React Native CLI** para listar, filtrar, favoritar e adicionar tênis ao carrinho. O projeto serve como vitrine de estudos com foco em estado global, tipagem com TypeScript e interface construída com **Tamagui**.

---

## ✨ Principais funcionalidades

- Feed com destaques por marca e navegação entre categorias.
- Tela de detalhes com seleção de tamanhos, condições de pagamento e ações de “Adicionar ao carrinho” e “Favoritar”.
- Carrinho global via Context + useReducer: calcula subtotal, total e exibe quantidade de itens.
- Lista de favoritos persistida em contexto, com prevenção de duplicados.
- Utilitário próprio para formatação de moeda (`formatCurrency` / `parseCurrencyToNumber`).
- Navegação combinando **stack** e **bottom tabs** com tipagem forte.

---

## 🛠️ Stack técnico

| Tecnologia | Uso |
|------------|-----|
| React Native 0.82 | Core do app |
| TypeScript 5.x | Tipagem estática |
| React Navigation 7.x | Navegação stack + tabs |
| Tamagui 1.135 | Layout e componentes com animações |
| React Context + useReducer | Estado global (carrinho e favoritos) |
| React Native Reanimated / Gesture Handler | Suporte a gestos/efeitos |
| ESLint + Prettier | Padronização e lint |

---

## 🧱 Estrutura de pastas (resumida)

```
src/
├─ components/
│  └─ ShoeCard.tsx           # Card de produto com ações de navegação/like
├─ navigation/
│  ├─ AppNavigator.tsx       # Stack (Home + Details)
│  ├─ TabNavigator.tsx       # Abas: Home, Busca, Carrinho, Favoritos, Perfil
│  └─ types.ts               # Declaração RootStackParamList e TabParamList
├─ screens/
│  ├─ CartScreen/            # Contexto + reducer + tela do carrinho
│  ├─ FavoritesScreen/       # Contexto + reducer + tela de favoritos
│  ├─ DetailsScreen.tsx      # Tela de detalhes do produto
│  └─ HomeScreen.tsx         # Home com filtros e destaques
├─ types/
│  └─ shoe.ts                # Modelo base de produto
└─ utils/
   └─ currency.ts            # Helpers de formatação numérica
```

---

## 🚀 Como rodar localmente

> Pré-requisitos: Node 20+, Java 17, Xcode (macOS) ou Android Studio, ambiente do [React Native CLI](https://reactnative.dev/docs/set-up-your-environment) configurado.

1. **Instale as dependências**
   ```bash
   npm install
   # ou
   yarn
   ```

2. **Inicie o Metro bundler**
   ```bash
   npm start
   ```

3. **Rodando no Android**
   ```bash
   npm run android
   ```

4. **Rodando no iOS (macOS)**
   ```bash
   cd ios
   bundle install        # primeira vez
   bundle exec pod install
   cd ..
   npm run ios
   ```

O app será carregado no emulador ou device conectado com Fast Refresh habilitado.

---

## 📱 Build instalável (APK de release)

1. Gere (ou reutilize) uma keystore:
   ```bash
   keytool -genkeypair -v -keystore android/app/release.keystore -alias lojasapatos \
     -keyalg RSA -keysize 2048 -validity 10000
   ```
   Atualize `android/gradle.properties` com:
   ```
   MYAPP_UPLOAD_STORE_FILE=release.keystore
   MYAPP_UPLOAD_KEY_ALIAS=lojasapatos
   MYAPP_UPLOAD_STORE_PASSWORD=suasenha
   MYAPP_UPLOAD_KEY_PASSWORD=suasenha
   ```

2. No arquivo `android/app/build.gradle`, confirme que o bloco `release` usa essas variáveis.

3. Execute o build:
   ```bash
   cd android
   ./gradlew assembleRelease
   ```

4. O APK assinado estará em `android/app/build/outputs/apk/release/app-release.apk`. Compartilhe esse arquivo no portfólio para instalação direta em dispositivos Android.

> Para gerar `.aab` (Play Store) use `./gradlew bundleRelease`. No iOS, o caminho é via Xcode / `xcodebuild archive` gerando um `.ipa`.

---

## 📖 Scripts úteis

| Comando            | Descrição                                      |
|--------------------|------------------------------------------------|
| `npm start`        | Inicia Metro bundler                           |
| `npm run android`  | Build + install no emulador/dispositivo Android|
| `npm run ios`      | Build + install no simulador iOS (macOS)       |
| `npm run lint`     | Executa ESLint                                 |
| `npm run lint:fix` | Lint + correção automática                     |
| `npm run format`   | Formata arquivos `src/**/*` com Prettier       |

---

## 💡 Próximos passos sugeridos

- Persistir estados (AsyncStorage/SecureStore) para manter carrinho/favoritos entre sessões.
- Integrar com uma API real para buscar catálogo e estoque.
- Adicionar autenticação (login/cadastro) e histórico de pedidos.
- Criar testes automatizados (Jest + Testing Library).
- Publicar screenshots/GIFs e o APK no README ou em páginas do portfólio.

---

## 📄 Licença

Projeto de estudo. Utilize como referência nos seus próprios projetos, atribuindo créditos quando pertinente.

---

Qualquer dúvida ou sugestão, fique à vontade para abrir uma issue ou conversar comigo! 😊
