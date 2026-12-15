# Backend

AIVideo Studio 的 FastAPI 后端服务。

## 启动

1. 先建立数据库隧道：Xshell 将会话的 `127.0.0.1:5433` 转发到服务器的 `localhost:5432`（或使用等价 SSH 命令）。
2. 进入后端目录并安装依赖：

```powershell
cd D:\ai-video-studio\backend
.venv\Scripts\python.exe -m pip install -r requirements.txt
```

3. 复制 `.env.example` 为 `.env`，填入数据库密码和 DeepSeek API Key。
4. 启动服务：

```powershell
.venv\Scripts\python.exe -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

打开 http://127.0.0.1:8000/docs 查看 Swagger。

## 主要接口

- `GET /api/health`
- `GET /api/projects`
- `POST /api/projects`
- `GET /api/projects/{project_id}`
- `DELETE /api/projects/{project_id}`
- `POST /api/projects/{project_id}/script/generate`：调用 DeepSeek（LangChain `ChatDeepSeek`）生成分镜并保存到 `scenes` 表
- `GET /api/projects/{project_id}/scenes`：查询项目已保存的分镜

## 目录

```text
backend/
├── app/
│   ├── main.py
│   ├── database.py
│   ├── core/config.py
│   ├── models/{project.py,scene.py}
│   ├── schemas/{project.py,script.py}
│   ├── services/deepseek_script.py
│   └── api/routes/projects.py
├── .env.example
├── requirements.txt
└── README.md
```
