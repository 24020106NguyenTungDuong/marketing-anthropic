# Run the Claude marketing presentation locally

You need [Python 3.8 or later](https://www.python.org/downloads/) and a web browser. No build or dependency installation is required.

## Start the server

Open a terminal in the project root (the folder containing `dist/` and `package.json`). Run the command for your operating system.

**macOS or Linux**

```sh
python3 -m http.server --bind 127.0.0.1 --directory dist 8000
```

**Windows PowerShell**

```powershell
py -3 -m http.server --bind 127.0.0.1 --directory dist 8000
```

If both `npm` and `python3` are available, you can also run `npm start` or `npm run dev` to start the same server.

## Open the presentation

Keep the terminal open and visit the [slides](http://127.0.0.1:8000/) or [speaker notes](http://127.0.0.1:8000/loi-thoai.html) in your browser. Embedded YouTube videos require an internet connection.

If port `8000` is busy, replace it with `8080` in both the Python command and the browser URL.

Press **Ctrl+C** in the terminal to stop the server.
