# 💬 WebSocket Chat Application

A real-time chat application built using Spring Boot (WebSocket + STOMP) and React (Vite).  
Users can enter their name and chat instantly across multiple browser tabs.

---

## 🚀 Features

- Real-time messaging using WebSockets  
- Users enter their own name before joining  
- Multiple users can chat simultaneously  
- Instant message broadcasting  
- Clean and centered chat UI  

---

## 🛠️ Tech Stack

Backend:
- Java  
- Spring Boot  
- WebSocket (STOMP)  

Frontend:
- React (Vite)  
- SockJS  
- STOMP.js  
- CSS  

---

## 📂 Project Structure

backend/
 ├── config/
 ├── controller/
 ├── model/

frontend/
 ├── src/
 │    ├── pages/
 │    ├── services/
 │    ├── styles/

---

## ⚙️ How It Works

1. User enters name on join screen  
2. Frontend connects to WebSocket endpoint `/ws`  
3. Messages are sent to `/app/chat`  
4. Server broadcasts messages to `/topic/messages`  
5. All connected clients receive messages instantly  

---

## 🖼️ Screenshots

### Join Screen
<img width="423" height="291" alt="image" src="https://github.com/user-attachments/assets/0f7784dd-fa13-4d71-9aad-ba68f99d8420" />


### Chat UI
<img width="443" height="513" alt="image" src="https://github.com/user-attachments/assets/3ceefdd7-34fa-47a3-8616-191744f51d22" />


### Multi-tab Chat
<img width="1509" height="620" alt="image" src="https://github.com/user-attachments/assets/fc065dbf-dfc3-48e7-8236-77062d9fe761" />


---

## ▶️ Run Locally

Backend:
mvn spring-boot:run

Runs on:
http://localhost:8080

Frontend:
npm install
npm run dev

Runs on:
http://localhost:5173

---

## 🔧 Configuration

Backend WebSocket endpoint:
/ws

Frontend connects to:
http://localhost:8080/ws

---

## 📌 Future Improvements

- User authentication  
- Online users list  
- Private messaging  
- Database storage  
- Typing indicators  

---

## 💡 Notes

- Open multiple tabs to simulate multiple users  
- Each tab can join with a different name  
- Backend must be running before frontend  

---

## 📜 License

This project is for educational purposes.
