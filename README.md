# Hello World Node.js Docker App

This is a simple Node.js app configured to run in Docker.

## Run locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the app:
   ```bash
   npm start
   ```
3. Open http://localhost:8080

## Run with Docker

1. Build the image:
   ```bash
   docker build -t hello-node-docker .
   ```
2. Run the container:
   ```bash
   docker run -p 8080:8080 hello-node-docker
   ```
3. Open http://localhost:8080
