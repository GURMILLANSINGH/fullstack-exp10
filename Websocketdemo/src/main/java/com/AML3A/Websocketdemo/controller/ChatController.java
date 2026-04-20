package com.AML3A.Websocketdemo.controller;

import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.stereotype.Controller;

import com.AML3A.Websocketdemo.model.Message; // fix this path

@Controller
public class ChatController {

    @MessageMapping("/chat")          // client sends → /app/chat
    @SendTo("/topic/messages")        // broadcast → /topic/messages
    public Message sendMessage(Message message) {
        System.out.println(message.getSender() + " : " + message.getContent());
        return message;
    }
}