import React, { useState, useEffect, useRef } from 'react';
import { Agent, Message } from '../types';
import { createChatSession, sendMessageStream } from '../services/geminiService';
import { Send, Menu, Loader2, Info, Trash2, Copy, Check } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { DISCLAIMER_TEXT } from '../constants';
import { Chat, GenerateContentResponse, Content } from '@google/genai';

interface ChatAreaProps {
  agent: Agent;
  onMenuClick: () => void;
}

const ChatArea: React.FC<ChatAreaProps> = ({ agent, onMenuClick }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [chatSession, setChatSession] = useState<Chat | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const STORAGE_KEY = `healthmind_chat_${agent.id}`;

  // Initialize chat when agent changes
  useEffect(() => {
    const savedMessagesJson = localStorage.getItem(STORAGE_KEY);
    let initialMessages: Message[] = [];
    let historyForSdk: Content[] = [];

    if (savedMessagesJson) {
      try {
        initialMessages = JSON.parse(savedMessagesJson);
        // Map stored messages to SDK Content format
        historyForSdk = initialMessages
          .filter(m => m.content && m.content.trim() !== '') // Ensure content exists
          .map(m => ({
            role: m.role,
            parts: [{ text: m.content }]
          }));
      } catch (error) {
        console.error("Failed to parse chat history:", error);
        localStorage.removeItem(STORAGE_KEY);
      }
    }

    if (initialMessages.length === 0) {
      initialMessages = [{
        id: 'welcome',
        role: 'model',
        content: `Hello! I'm ${agent.name}, your ${agent.role}. How can I assist you today?`,
        timestamp: Date.now()
      }];
    }

    setMessages(initialMessages);
    
    // Create session with history
    const newChat = createChatSession(agent, historyForSdk);
    setChatSession(newChat);
    
    setIsLoading(false);
    // Focus input on agent switch
    setTimeout(() => inputRef.current?.focus(), 100);
  }, [agent.id]);

  // Persist messages to localStorage whenever they change
  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    }
  }, [messages, STORAGE_KEY]);

  // Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleClearHistory = () => {
    if (window.confirm("Are you sure you want to clear this conversation?")) {
      localStorage.removeItem(STORAGE_KEY);
      const welcomeMsg: Message = {
        id: 'welcome',
        role: 'model',
        content: `Hello! I'm ${agent.name}, your ${agent.role}. How can I assist you today?`,
        timestamp: Date.now()
      };
      setMessages([welcomeMsg]);
      const newChat = createChatSession(agent, []);
      setChatSession(newChat);
    }
  };

  const handleCopy = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      console.error('Failed to copy text:', err);
    }
  };

  const handleSend = async () => {
    if (!input.trim() || !chatSession || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim(),
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    // Placeholder for AI response
    const aiMessageId = (Date.now() + 1).toString();
    const initialAiMessage: Message = {
        id: aiMessageId,
        role: 'model',
        content: '', // Start empty
        timestamp: Date.now()
    };
    
    setMessages(prev => [...prev, initialAiMessage]);

    try {
      const stream = await sendMessageStream(chatSession, userMessage.content);
      
      let fullText = '';
      
      for await (const chunk of stream) {
        const chunkText = (chunk as GenerateContentResponse).text;
        if (chunkText) {
          fullText += chunkText;
          setMessages(prev => 
            prev.map(msg => 
              msg.id === aiMessageId 
                ? { ...msg, content: fullText } 
                : msg
            )
          );
        }
      }
    } catch (error) {
      console.error("Chat error:", error);
      setMessages(prev => [
        ...prev, 
        {
          id: Date.now().toString(),
          role: 'model',
          content: "I apologize, but I'm having trouble connecting right now. Please try again in a moment.",
          timestamp: Date.now()
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-slate-50 relative">
      {/* Header */}
      <div className="bg-white px-6 py-4 border-b border-slate-200 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <button 
            onClick={onMenuClick}
            className="md:hidden p-2 text-slate-500 hover:bg-slate-100 rounded-lg"
          >
            <Menu className="w-6 h-6" />
          </button>
          
          <div className={`w-10 h-10 rounded-full flex items-center justify-center text-xl bg-${agent.color}-100`}>
            {agent.avatar}
          </div>
          <div>
            <h2 className="font-bold text-slate-800">{agent.name}</h2>
            <p className="text-sm text-slate-500">{agent.role}</p>
          </div>
        </div>
        <button 
            onClick={handleClearHistory}
            className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
            title="Clear Conversation"
        >
            <Trash2 className="w-5 h-5" />
        </button>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 scrollbar-hide">
        {/* Disclaimer Banner */}
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-xs text-amber-800 flex items-start gap-2 max-w-2xl mx-auto mb-6">
            <Info className="w-4 h-4 mt-0.5 flex-shrink-0" />
            <p>{DISCLAIMER_TEXT}</p>
        </div>

        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div 
              className={`
                group relative max-w-[85%] md:max-w-[70%] rounded-2xl px-5 py-3 shadow-sm
                ${msg.role === 'user' 
                  ? 'bg-teal-600 text-white rounded-br-none' 
                  : 'bg-white text-slate-800 border border-slate-100 rounded-bl-none'}
              `}
            >
              {msg.role === 'model' ? (
                <>
                  <div className="prose prose-sm max-w-none prose-p:leading-normal prose-a:text-teal-600 hover:prose-a:text-teal-700">
                      <ReactMarkdown>{msg.content}</ReactMarkdown>
                      {msg.content === '' && <span className="animate-pulse">...</span>}
                  </div>
                  {msg.content && (
                    <div className="mt-2 flex justify-end">
                      <button
                        onClick={() => handleCopy(msg.content, msg.id)}
                        className="flex items-center gap-1.5 p-1.5 text-xs font-medium text-slate-400 hover:text-teal-600 hover:bg-slate-50 rounded-lg transition-colors"
                        title="Copy to clipboard"
                        aria-label="Copy message"
                      >
                        {copiedId === msg.id ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
              )}
            </div>
          </div>
        ))}
        {isLoading && messages[messages.length - 1]?.role === 'user' && (
           <div className="flex justify-start">
             <div className="bg-white border border-slate-100 rounded-2xl rounded-bl-none px-5 py-4 shadow-sm flex items-center gap-2">
               <Loader2 className="w-4 h-4 animate-spin text-teal-600" />
               <span className="text-xs text-slate-400">Thinking...</span>
             </div>
           </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white border-t border-slate-200">
        <div className="max-w-4xl mx-auto flex items-end gap-2 bg-slate-50 p-2 rounded-2xl border border-slate-200 focus-within:ring-2 focus-within:ring-teal-500/20 focus-within:border-teal-500 transition-all">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder={`Ask ${agent.name} about your health...`}
            className="flex-1 bg-transparent border-none focus:ring-0 p-3 text-slate-800 placeholder-slate-400"
            disabled={isLoading}
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className={`
              p-3 rounded-xl flex items-center justify-center transition-all
              ${input.trim() && !isLoading 
                ? 'bg-teal-600 text-white hover:bg-teal-700 shadow-md' 
                : 'bg-slate-200 text-slate-400 cursor-not-allowed'}
            `}
          >
            {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
          </button>
        </div>
        <p className="text-center text-xs text-slate-400 mt-2">
            AI can make mistakes. Please double-check important health information.
        </p>
      </div>
    </div>
  );
};

export default ChatArea;