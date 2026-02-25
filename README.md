# DataFlow Pro - Secure Authentication Portal

Thank you for your order! This is a complete full-stack web application featuring a secure, encrypted PostgreSQL backend.

## How to run this project on your computer:

1. **Database Setup:**
   - Open pgAdmin and create a database named `dataflow_db`.
   - Open the Query Tool and run this command:
     CREATE TABLE users ( id SERIAL PRIMARY KEY, email VARCHAR(255) UNIQUE NOT NULL, password VARCHAR(255) NOT NULL );

2. **Server Setup:**
   - Open the `server.js` file and change `'YOUR_PASSWORD'` (line 16) to your actual pgAdmin password.
   - Open your terminal in this folder and run: `npm install`
   - Start the server by running: `node server.js`

3. **Launch the App:**
   - Open `index.html` in your web browser and start securely registering users!