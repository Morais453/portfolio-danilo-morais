# Portfólio Digital de Prestação de Serviços — Danilo Morais

Portfólio profissional, responsivo (Mobile First), em **Dark Mode nativo** e orientado à **Segurança da Informação (LGPD)**, apresentando serviços em:

1. **Tecnologia da Informação (TI)**
2. **Auxiliar Administrativo**
3. **Motorista Particular**

---

## 1. Como executar localmente

Pré-requisito: [Node.js 18+](https://nodejs.org/) instalado.

```bash
# 1. Instalar dependências
npm install

# 2. (Opcional) Copiar variáveis de ambiente e preencher seus contatos
cp .env.example .env

# 3. Rodar em ambiente de desenvolvimento
npm run dev
```

Acesse no navegador o endereço exibido no terminal (geralmente `http://localhost:5173`).

---

## 2. Onde personalizar dados, serviços e contatos

Todas as informações ficam centralizadas em um único arquivo:

- **`src/config/portfolioConfig.js`**

Nele você pode editar sem tocar nos componentes:
- Nome, apresentação, região e disponibilidade (`profile`)
- WhatsApp, telefone, e-mail, LinkedIn e Instagram (`contact`)
- Serviços, descrições e tags de tecnologias (`services`)
- Habilidades e experiências (`skills`, `experiences`)
- URL oficial de produção para o QR Code (`productionUrl`)

> **Foto de perfil (opcional):** basta colocar uma imagem na pasta `public/` (ex.: `public/foto.jpg`) e preencher `avatarUrl: '/foto.jpg'` em `src/config/portfolioConfig.js`.

---

## 3. Como publicar na Vercel (Deploy em Produção)

1. Crie um repositório no **GitHub** e envie este projeto:
   ```bash
   git init
   git add .
   git commit -m "Versao inicial do portfolio"
   git branch -M main
   git remote add origin https://github.com/SEU-USUARIO/portfolio-danilo-morais.git
   git push -u origin main
   ```
2. Acesse [vercel.com](https://vercel.com), clique em **Add New... > Project** e importe o repositório.
3. Em **Environment Variables** (opcional, recomendado para não expor seu telefone/e-mail no GitHub público), adicione:
   - `VITE_PRODUCTION_URL` → sua URL definitiva da Vercel (ex.: `https://portfolio-danilo-morais.vercel.app`)
   - `VITE_WHATSAPP_NUMBER` → seu número com DDI + DDD (ex.: `5591988887777`)
   - `VITE_PHONE_DISPLAY` → ex.: `(91) 98888-7777`
   - `VITE_CONTACT_EMAIL` → seu e-mail profissional
   - `VITE_LINKEDIN_URL` → link do seu LinkedIn
   - `VITE_INSTAGRAM_URL` → link do seu Instagram (ou deixe vazio)
4. Clique em **Deploy**.

Assim que o link definitivo for gerado, garanta que `VITE_PRODUCTION_URL` (ou `productionUrl` em `portfolioConfig.js`) aponte para essa URL oficial e faça um redeploy.

---

## 4. QR Code para Impressão

Na seção **Contato**, o site gera automaticamente o **QR Code em alta resolução (1024×1024 px)** em fundo branco puro (`#FFFFFF`) usando a biblioteca `qrcode` localmente (sem serviços externos). Basta clicar em **Baixar PNG** para usar em cartões de visita, currículos ou divulgação impressa.

---

## 5. Checklist de Segurança Implementado

- [x] **Site estático somente leitura** (zero banco de dados, zero login, zero armazenamento de dados de visitantes).
- [x] **Conformidade LGPD (minimização de dados):** nenhum dado sensível, endereço residencial ou categoria de CNH exposto.
- [x] **Variáveis de ambiente (`.env`):** suporte para manter contatos fora do código-fonte público.
- [x] **Cabeçalhos HTTP de segurança (`vercel.json`):** `Content-Security-Policy (CSP)`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy` e `Strict-Transport-Security (HSTS)`.
- [x] **Sanitização e anti-spam no formulário:** validação de entrada, remoção de caracteres HTML, campo *honeypot* invisível e *cooldown* entre envios.
- [x] **Links externos protegidos:** `rel="noopener noreferrer"` e validação de protocolo seguro (`https://`).
- [x] **Página 404 personalizada** (`src/components/NotFound.jsx`).
