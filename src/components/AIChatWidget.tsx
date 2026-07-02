'use client';

import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Sparkles, RefreshCw } from 'lucide-react';
import { ChatMessage } from '@/lib/gemini';

export function AIChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'model',
      content: "Hi! I'm **J-Buddy**, your JKart AI assistant. 🌟\n\nI can suggest gifts, search products by price, or help with shipping questions. What are you looking for today?"
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll chat to bottom on updates
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    const userMessageText = inputValue;
    setInputValue('');
    setIsLoading(true);

    // Add user message to history
    const updatedMessages = [...messages, { role: 'user', content: userMessageText } as ChatMessage];
    setMessages(updatedMessages);

    try {
      // Send chat request to Gemini proxy endpoint
      const response = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMessageText,
          history: updatedMessages.slice(0, -1) // send current history except the last added user message
        })
      });

      const data = await response.json();
      
      if (response.ok && data.reply) {
        setMessages([...updatedMessages, { role: 'model', content: data.reply }]);
      } else {
        setMessages([...updatedMessages, { role: 'model', content: "Sorry, I'm having trouble connecting. Let me know if I can help you with anything else!" }]);
      }
    } catch (err) {
      console.error("Chatbot API error:", err);
      setMessages([...updatedMessages, { role: 'model', content: "I ran into a connection error. Please try again in a moment." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetChat = () => {
    setMessages([
      {
        role: 'model',
        content: "Chat reset! How can I help you find products or navigate JKart?"
      }
    ]);
  };

  // Helper to format basic markdown (bold, lists, code, br) safely
  const renderMessageContent = (text: string) => {
    // Escape HTML tags to prevent XSS
    let html = text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");

    // Convert double asterisks to strong
    html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    
    // Convert single asterisks to em
    html = html.replace(/\*(.*?)\*/g, '<em>$1</em>');
    
    // Convert backticks to code block
    html = html.replace(/`(.*?)`/g, '<code class="bg-gray-100 dark:bg-gray-800 px-1 py-0.5 rounded text-xs">$1</code>');

    // Convert bullet lists (lines starting with * or - followed by space)
    const lines = html.split('\n');
    let inList = false;
    const formattedLines = lines.map(line => {
      const match = line.match(/^(\*|-)\s+(.*)$/);
      if (match) {
        const itemContent = match[2];
        if (!inList) {
          inList = true;
          return `<ul class="list-disc pl-5 my-1.5 space-y-1"><li>${itemContent}</li>`;
        }
        return `<li>${itemContent}</li>`;
      } else {
        if (inList) {
          inList = false;
          return `</ul>\n${line}`;
        }
        return line;
      }
    });
    
    if (inList) {
      formattedLines.push('</ul>');
    }

    html = formattedLines.join('\n');
    
    // Convert line breaks
    html = html.replace(/\n/g, '<br />');

    return (
      <div 
        className="text-sm leading-relaxed space-y-1"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      
      {/* FLOATING ACTION BUTTON */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-xl hover:from-purple-700 hover:to-indigo-700 transition-transform duration-300 hover:scale-110 active:scale-95 animate-bounce"
          style={{ animationDuration: '3s' }}
        >
          <MessageSquare className="h-6 w-6" />
        </button>
      )}

      {/* CHAT WINDOW */}
      {isOpen && (
        <div className="flex h-[500px] w-[350px] flex-col rounded-2xl border border-border-color bg-card-bg shadow-2xl transition-all duration-300 animate-in slide-in-from-bottom-5">
          
          {/* Header */}
          <div className="flex items-center justify-between rounded-t-2xl bg-gradient-to-r from-[#1A3E8C] to-indigo-800 p-4 text-white">
            <div className="flex items-center space-x-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#1A3E8C]">
                <Sparkles className="h-4.5 w-4.5 text-purple-600" />
              </div>
              <div>
                <h3 className="font-bold text-sm">J-Buddy Chat</h3>
                <span className="text-[10px] text-indigo-200">JKart AI Shopping Guide</span>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <button 
                onClick={handleResetChat} 
                className="rounded-lg p-1 text-indigo-200 hover:bg-white/10 hover:text-white transition-colors"
                title="Reset Conversation"
              >
                <RefreshCw className="h-4 w-4" />
              </button>
              <button 
                onClick={() => setIsOpen(false)} 
                className="rounded-lg p-1 text-indigo-200 hover:bg-white/10 hover:text-white transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Messages body */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50 dark:bg-slate-900/20">
            {messages.map((msg, i) => (
              <div 
                key={i} 
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div 
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 shadow-sm ${
                    msg.role === 'user' 
                      ? 'bg-[#1A3E8C] text-white rounded-tr-none' 
                      : 'bg-white text-slate-800 dark:bg-gray-800 dark:text-slate-200 border border-gray-100 dark:border-gray-700/80 rounded-tl-none'
                  }`}
                >
                  {renderMessageContent(msg.content)}
                </div>
              </div>
            ))}
            
            {/* Loading bubble */}
            {isLoading && (
              <div className="flex justify-start">
                <div className="max-w-[85%] rounded-2xl bg-white text-slate-800 dark:bg-gray-800 dark:text-slate-200 border border-gray-100 dark:border-gray-700/80 rounded-tl-none px-4 py-3 shadow-sm flex items-center space-x-1">
                  <div className="h-2 w-2 rounded-full bg-slate-400 dark:bg-slate-500 animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="h-2 w-2 rounded-full bg-slate-400 dark:bg-slate-500 animate-bounce" style={{ animationDelay: '150ms' }}></div>
                  <div className="h-2 w-2 rounded-full bg-slate-400 dark:bg-slate-500 animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Form input */}
          <form 
            onSubmit={handleSendMessage}
            className="border-t border-border-color p-3 bg-card-bg flex items-center space-x-2"
          >
            <input
              type="text"
              placeholder="Ask J-Buddy anything..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="flex-1 bg-slate-100 rounded-full px-4 py-2 text-sm focus:outline-none dark:bg-slate-800 border-none"
              disabled={isLoading}
            />
            <button
              type="submit"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1A3E8C] text-white hover:bg-[#132E6B] dark:bg-[#FFC107] dark:text-[#1A3E8C] dark:hover:bg-[#E0A800] disabled:opacity-50 transition-colors shrink-0"
              disabled={!inputValue.trim() || isLoading}
            >
              <Send className="h-4 w-4" />
            </button>
          </form>

        </div>
      )}
    </div>
  );
}
export default AIChatWidget;
