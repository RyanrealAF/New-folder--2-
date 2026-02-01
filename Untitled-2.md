### **1. Start the backend first**
You’re running a FastAPI server locally.  
The backend’s only job is to accept an audio file, run Spleeter’s drum model, and return the paths to the kick, snare, and hi‑hat stems.

To work on the backend:

- Go into the `backend` folder  
- Install the Python requirements  
- Start the FastAPI server on port 8000  
- Confirm it responds at `/health`  

Once that server is running, leave it alone.  
Electron will talk to it like a normal web API.

---

### **2. Build the frontend as a normal Vite + React app**
The UI is just a React page that:

- Lets the user pick an audio file  
- Sends it to the FastAPI endpoint  
- Shows the three returned stems  
- Lets the user play them back  

During development:

- Run `npm run dev`  
- The frontend will be served at `http://localhost:5173`  
- The backend stays at `http://127.0.0.1:8000`  

The UI should read the API URL from the Electron preload script so it works the same in dev and production.

---

### **3. Wrap the frontend in Electron**
Electron is only responsible for:

- Creating a desktop window  
- Loading the React app  
- Exposing the API URL to the renderer  
- Packaging everything into a Windows EXE  

During development:

- Start Vite  
- Wait for it to be ready  
- Launch Electron and point it at the dev server  

In production:

- Build the frontend  
- Electron loads the static `dist/index.html` file  
- The backend is still expected to be running locally  

Electron does **not** run Python.  
Electron does **not** spawn Spleeter.  
Electron only talks to the FastAPI server.

---

### **4. Preload script exposes environment info**
Electron’s preload script injects a small object into the browser window:

- `API_URL` → where the backend lives  

The React app reads this value and uses it for all requests.

This keeps the UI environment‑agnostic.

---

### **5. Build the Windows EXE**
When everything works in dev:

- Build the frontend  
- Run electron‑builder  
- It packages the Electron app into a Windows EXE  
- The EXE loads the built React UI  
- The EXE still expects the FastAPI backend to be running  

This is a **local‑first architecture**.  
The backend is not bundled inside Electron — it runs separately.

---

### **6. Developer workflow summary**
Here’s the day‑to‑day loop in plain English:

1. Start the FastAPI backend  
2. Start the React dev server  
3. Start Electron in dev mode  
4. Make UI changes → see them instantly  
5. Make backend changes → restart backend  
6. When ready, build the frontend  
7. Package the Electron app  
8. Test the EXE on Windows  

Everything stays modular and predictable.

