import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Bot, User } from "lucide-react";

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      type: "bot",
      text: "Hi!, I'm PiiEyy, Philip's assistant. Ask me about his projects, skills, experience or employment status",
      date: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  };
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getBotResponse = (userMessage) => {
    const message = userMessage.toLowerCase();

    if (
      message.includes("skill") ||
      message.includes("tech") ||
      message.includes("stack")
    ) {
      return {
        text: "Philip specializes in React, Tailwind CSS, Python FastAPI, PostgreSQL, and Firebase. He alse has experience with Docker, Linux fundamentals, and cybersecurity (TryHackMe SOC Level 1).",
      };
    } else if (
      message.includes("hi") ||
      message.includes("hello") ||
      message.includes("good")
    ) {
      return {
        text: "Hi!, I'm PiiEyy, Philip's assistant. Ask me about his projects, skills, experience or employment status",
      };
    } else if (message.includes("project")) {
      return {
        text: "Philip has worked on production-ready web applications including OCR-based API data extraction, FastAPI backends, and cloud deployments on Vercel and Render. Check out the Projects section for more details!",
      };
    } else if (
      message.includes("experience") ||
      message.includes("work") ||
      message.includes("resume") ||
      message.includes("csv")
    ) {
      return {
        text: "Philip is a Junior Developer currently seeking frontend or IT/Networking roles. He focuses on building maintainable, production-ready applications with clean code and intuitive interfaces.",
        hasButton: true,
        buttonText: "📄 Download Resume",
        buttonLink: "/Resume-Philip.pdf",
      };
    } else if (
      message.includes("education") ||
      message.includes("diploma") ||
      message.includes("degree")
    ) {
      return {
        text: "Philip holds a Bachelor of Science in Computer Science from STI College of Bacoor, Philippines (2025).",
      };
    } else if (
      message.includes("contact") ||
      message.includes("hire") ||
      message.includes("personal") ||
      message.includes("information")
    ) {
      return {
        text: "You can reach Philip through the Contacts section below! He's actively seeking opportunities and would love to connect.",
      };
    } else if (
      message.includes("hobby") ||
      message.includes("hobbies") ||
      message.includes("interest")
    ) {
      return {
        text: "When not coding, Philip enjoys watching tech videos, playing games, going to the gym, and watching movies. He believes in balancing work and hobbies for creativity!",
      };
    } else {
      return {
        text: "That's a great question! Feel free to ask me about Philip's skills, projects, experience, education, or how to contact him. I'm here to help!",
      };
    }
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage = {
      type: "user",
      text: inputValue,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    setTimeout(() => {
      const botResponse = {
        type: "bot",
        ...getBotResponse(inputValue),
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const quickQuestions = [
    "What are your skills?",
    "Tell me about your projects",
    "What's your experience?",
    "How can I contact you",
    "Are you currently working/employed?",
  ];

  return (
    <>
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 260, damping: 20 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 bg-orange-500 text-white rounded-full p-4 shadow-2xl hover:shadow-orange-500/50 transition-shadow cursor-pointer"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X size={28} />
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <MessageCircle size={28} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* NOTIFICAION BAGDE*/}
        {!isOpen && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center font-bold"
          >
            1
          </motion.div>
        )}

        <motion.div
          className="absolute inset-0 rounded-full bg-orange-500"
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.5, 0, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </motion.button>

      {/* CHAT WINDOW */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed bottom-24 right-6 z-50 w-96 max-w-[calc(100vw-3rem)] h-150 max-h-[calc(100vh-8rem)] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-gray-200"
          >
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="bg-orange-500 text-white p-4 flex items-center gap-3"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="bg-white/20 p-2 rounded-full"
              >
                <Bot size={24} />
              </motion.div>
              <div className="flex-1">
                <h3 className="font-bold font-anta text-lg">
                  PiiEyy your AI Assistant
                </h3>
                <p className="text-xs text-white/80">Ask me anything!</p>
              </div>
              <motion.div
                className="w-2 h-2 bg-green-400 rounded-full"
                animate={{ opacity: [1, 0.5, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.div>

            {/* MESSAGES */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
              {messages.map((message, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex gap-2 ${
                    message.type === "user" ? "flex-row-reverse" : "flex-row"
                  }`}
                >
                  <div
                    className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                      message.type === "user"
                        ? "bg-orange-500 text-white"
                        : "bg-gray-700 text-white"
                    }`}
                  >
                    {message.type === "user" ? (
                      <User size={18} />
                    ) : (
                      <Bot size={18} />
                    )}
                  </div>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className={`max-w-[70%] p-3 rounded-2xl ${
                      message.type === "user"
                        ? "bg-orange-500 text-white rounded-tr-none"
                        : "bg-white text-gray-800 rounded-tl-none shadow-sm"
                    }`}
                  >
                    <p className="text-sm">{message.text}</p>
                    {message.hasButton && (
                      <motion.a
                        href={message.buttonLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        download
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="inline-flex items-center gap-2 mt-3 px-4 py-2 bg-orange-500 text-white rounded-lg text-sm font-semibold hover:bg-orange-600 transition-colors"
                      >
                        {message.buttonText}
                      </motion.a>
                    )}
                  </motion.div>
                </motion.div>
              ))}

              {/* TYPING INDICATOR */}
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex gap-2"
                >
                  <div className="shrink-0 w-8 h-8 rounded-full bg-gray-700 text-white flex items-center justify-center">
                    <Bot size={18} />
                  </div>
                  <div className="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm">
                    <div className="flex gap-1">
                      {[0, 1, 2].map((i) => (
                        <motion.div
                          key={i}
                          className="w-2 h-2 bg-gray-400 rounded-full"
                          animate={{ y: [0, -5, 0] }}
                          transition={{
                            duration: 0.6,
                            repeat: Infinity,
                            delay: i * 0.15,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* QUICK QUESTIONS */}
            {messages.length === 1 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="px-4 pb-2 flex flex-wrap gap-2"
              >
                {quickQuestions.map((question, index) => (
                  <motion.button
                    key={index}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      setInputValue(question);
                      setTimeout(() => handleSendMessage(), 100);
                    }}
                    className="text-xs px-3 py-1.5 bg-orange-100 text-orange-600 rounded-full hover:bg-orange-200 transition-colors"
                  >
                    {question}
                  </motion.button>
                ))}
              </motion.div>
            )}

            {/* INPUT */}
            <div className="p-4 bg-white border-t border-gray-200">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message..."
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:border-orange-500 transition-colors"
                />
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleSendMessage}
                  disabled={!inputValue.trim()}
                  className="bg-orange-500 text-white p-2 rounded-full hover:bg-orange-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  <Send size={20} />
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatBot;
