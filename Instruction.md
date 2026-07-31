# How to Run Yuan Yuan Vision Lab

This guide explains how to download and run the portfolio on another computer.

## 1. Install the required software

Install:

- [Git](https://git-scm.com/downloads)
- [Node.js](https://nodejs.org/) version **22.13.0 or newer**

After installation, open a terminal and confirm both are available:

```bash
git --version
node --version
npm --version
```

## 2. Download the project

```bash
git clone https://github.com/yuanyuan-qwq/yuanyuan-vision-lab.git
cd yuanyuan-vision-lab
```

If the project is already downloaded, open its folder in a terminal and run:

```bash
git pull
```

## 3. Install the dependencies

```bash
npm ci
```

## 4. Start the website

### Windows

Open **Git Bash** inside the project folder, then run:

```bash
npm run dev
```

Using Git Bash is recommended because the project scripts use Unix-style environment variables.

If you prefer PowerShell, use:

```powershell
$env:WRANGLER_LOG_PATH=".wrangler/wrangler.log"
.\node_modules\.bin\vinext.cmd dev
```

### macOS or Linux

```bash
npm run dev
```

## 5. Open the website

Open this address in a browser:

[http://localhost:3000](http://localhost:3000)

Keep the terminal open while using the website. Press `Ctrl+C` in the terminal to stop it.

## Build and test

In Git Bash, macOS, or Linux:

```bash
npm test
```

In Windows PowerShell:

```powershell
$env:WRANGLER_LOG_PATH=".wrangler/wrangler.log"
.\node_modules\.bin\vinext.cmd build
node --test tests\rendered-html.test.mjs
```

The project does not require an API key, database, or `.env` file.

## Common problems

### `npm` is not recognized

Install Node.js, then close and reopen the terminal.

### PowerShell says scripts are disabled

Use Git Bash and run `npm run dev`, or use the PowerShell command shown above.

### Port 3000 is already in use

Stop the other development server with `Ctrl+C`, then run the start command again.
