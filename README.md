
 

  ## Running the code

  Run `npm i` to install the dependencies.

  Run `npm run dev` to start the development server.



  Run the Project (React + Node.js)
1. Install Node.js

Go to Node.js download page
 → download LTS version.

Run the installer and follow the prompts.

Verify installation in terminal or command prompt:

node -v
npm -v

2. Open Project in VS Code

Install Visual Studio Code
 if you don’t have it.

Open your project folder: Right-click → Open with Code or File → Open Folder in VS Code.

Open integrated terminal in VS Code: Terminal → New Terminal.

3. Install Dependencies

Run in terminal:

Frontend (React)
cd client   # if React app is in 'client' folder
npm install

Backend (Node.js)
cd server   # if backend is in 'server' folder
npm install

4. Start the Project
Backend
npm start       # or
npm run dev     # if using nodemon for auto-reload


Server usually runs on http://localhost:5000

Frontend
cd client       # go to React folder
npm start


Opens http://localhost:3000
 in your browser.

React hot reload updates the browser automatically when you save changes.

5. Notes

If packages are missing:

npm install <package-name>
