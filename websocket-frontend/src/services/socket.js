import SockJS from "sockjs-client";
import { Client } from "@stomp/stompjs";

let client = null;

export const connectSocket = (onMessage) => {
  const socket = new SockJS("http://localhost:8080/ws");

  client = new Client({
    webSocketFactory: () => socket,
    reconnectDelay: 5000,

    onConnect: () => {
      console.log("Connected");

      client.subscribe("/topic/messages", (msg) => {
        onMessage(JSON.parse(msg.body));
      });
    },
  });

  client.activate();
};

export const sendMessage = (msg) => {
  if (client && client.connected) {
    client.publish({
      destination: "/app/chat",
      body: JSON.stringify(msg),
    });
  }
};