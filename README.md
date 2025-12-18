# 📄 Electron PDF Converter

Um aplicativo desktop desenvolvido com **Electron.js** que permite converter documentos para **PDF** e **PDFs para imagens** de forma simples, rápida e totalmente offline.

O app suporta **arrastar e soltar arquivos** ou **selecionar pelo botão**, exibindo o status da conversão em tempo real e salvando automaticamente os arquivos convertidos na pasta **Downloads** do usuário.

---

## ✨ Funcionalidades

* ✅ Converter documentos para PDF

  * `.docx`, `.odt` → PDF
  * `.xlsx` → PDF
  * `.pptx` → PDF

* ✅ Converter PDF para imagens

  * PDF → `.png`
  * PDF → `.jpg`
  * PDF → `.jpeg`

* 🖱️ Suporte a **Drag & Drop**

* 📂 Seleção de arquivos via botão

* 📥 Arquivos convertidos salvos automaticamente em **Downloads**

* 🧹 Limpeza automática de arquivos temporários

* 🎨 Status visual no rodapé

  * Laranja → Processando
  * Verde → Conversão concluída
  * Vermelho → Erro

---

## 🖥️ Tecnologias Utilizadas

* [Electron.js](https://www.electronjs.org/)
* Node.js
* LibreOffice (modo headless)
* HTML5, CSS3 e JavaScript

---

## ⚠️ Requisito Importante

Este aplicativo **depende do LibreOffice instalado no Windows**, pois utiliza o executável `soffice.exe` para realizar as conversões.

📌 Caminho esperado:

```
C:\Program Files\LibreOffice\program\soffice.exe
```

Se o LibreOffice não estiver instalado, a conversão não funcionará.

---

## 📁 Estrutura do Projeto

```
electron-pdf/
├── main.js          # Processo principal (Electron)
├── preload.js       # Ponte segura entre renderer e main
├── renderer.js      # Lógica da interface
├── index.html       # Interface do usuário
├── styles.css       # Estilos do app
├── package.json     # Configuração do projeto
├── build/           # Ícone do app (opcional)
└── dist/            # Executável gerado
```

---

## ▶️ Executar em Modo Desenvolvimento

```bash
npm install
npm run dev
```

---

## 📦 Gerar Executável (.exe)

O projeto utiliza **electron-builder** para gerar o instalador do Windows.

### 1️⃣ Instalar dependências

```bash
npm install
```

### 2️⃣ Gerar o instalador

```bash
npm run build
```

### 3️⃣ Resultado

Após a build, o instalador estará disponível em:

```
dist/
└── Electron PDF Setup 1.0.0.exe
```

---

## 🧠 Como Funciona

1. O usuário arrasta ou seleciona um arquivo
2. O Electron envia o arquivo para o processo principal
3. O LibreOffice executa a conversão em modo **headless**
4. O arquivo convertido é salvo em **Downloads**
5. Arquivos temporários são removidos automaticamente

---

## 🔐 Segurança

* `contextIsolation` ativado
* Sem `nodeIntegration` no renderer
* Comunicação via `ipcMain` e `ipcRenderer`

---

## 🚀 Melhorias Futuras (Ideias)

* Detectar automaticamente se o LibreOffice está instalado
* Botão para abrir a pasta Downloads
* Barra de progresso
* Suporte a mais formatos de imagem
* Assinatura digital do executável

---

## 👤 Autor

Desenvolvido por **Emerson Carneiro da Silva**

---

## 📄 Licença

Este projeto está sob a licença **MIT**.

