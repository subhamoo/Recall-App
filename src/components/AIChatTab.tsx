import React, { useState, useRef, useEffect } from 'react';
import { useRecall } from '../context/RecallContext';
import { getAccentClasses } from '../utils/theme';
import { ChatMessage } from '../types';
import { Sparkles, Send, Brain, Bot, HelpCircle, Loader2, Link } from 'lucide-react';

export const AIChatTab: React.FC = () => {
  const { user, vaultItems, chatHistory, setChatHistory } = useRecall();
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const accent = getAccentClasses(user.colorTheme);

  // Auto scroll to bottom of chat
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatHistory, isLoading]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: 'msg-' + Date.now(),
      role: 'user',
      content: inputText.trim(),
      timestamp: Date.now()
    };

    setChatHistory(prev => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);

    try {
      // Gather context of active vault items
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...chatHistory, userMessage].map(m => ({
            role: m.role,
            content: m.content
          })),
          vaultItems: vaultItems.map(item => ({
            id: item.id,
            title: item.title,
            type: item.type,
            sourceType: item.sourceType,
            createdAt: item.createdAt,
            tags: item.tags,
            summary: item.summary,
            url: item.url
          }))
        })
      });

      if (!response.ok) {
        throw new Error('Connection failure with Recall AI engine.');
      }

      const resJson = await response.json();
      if (!resJson.success) {
        throw new Error(resJson.error || 'Cognitive query failure.');
      }

      const botMessage: ChatMessage = {
        id: 'msg-bot-' + Date.now(),
        role: 'model',
        content: resJson.reply,
        citations: resJson.citations,
        timestamp: Date.now()
      };

      setChatHistory(prev => [...prev, botMessage]);

    } catch (err: any) {
      console.error(err);
      const errorMessage: ChatMessage = {
        id: 'msg-bot-fail-' + Date.now(),
        role: 'model',
        content: "We've encountered an issue communicating with the AI Second Brain. Make sure your secrets include a valid `GEMINI_API_KEY`! 🧑‍💻",
        timestamp: Date.now()
      };
      setChatHistory(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const selectSuggestedQuestion = (question: string) => {
    if (isLoading) return;
    setInputText(question);
  };

  const samplePrompts = [
    { title: "Atomic Habits Laws", q: "What are the James Clear laws of habit change saved in my vault?" },
    { title: "Design Systems Grid", q: "Tell me about Figma auto layout and 8px grid baseline rules" },
    { title: "Cal Newport Newport Focus", q: "How do I cultivate deep focus blocks?" }
  ];

  return (
    <div className="flex flex-col h-full bg-transparent">
      
      {/* Dynamic Vault Status header indicator */}
      <div className="flex items-center justify-between p-4 bg-zinc-50/50 dark:bg-zinc-900/10 border border-zinc-100 dark:border-zinc-800 rounded-2xl mb-4 text-xs shrink-0">
        <div className="flex items-center gap-2">
          <Brain className="w-4 h-4 text-purple-400 shrink-0" />
          <span className="font-bold dark:text-zinc-300 text-zinc-700">RAG Vault Scanner</span>
        </div>
        <div className="flex items-center gap-1.5 font-bold dark:text-emerald-400 text-emerald-600 uppercase tracking-widest text-[10px]">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping shrink-0" />
          <span>{vaultItems.length} Docs Indexed</span>
        </div>
      </div>

      {/* Message output stream */}
      <div className="flex-1 overflow-y-auto space-y-4 px-1 min-h-0 pb-4">
        {chatHistory.map((msg) => {
          const isUser = msg.role === 'user';
          return (
            <div 
              key={msg.id} 
              className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} max-w-full font-sans`}
            >
              <div className={`p-4 rounded-2xl text-xs leading-relaxed max-w-[85%] border ${
                isUser 
                  ? 'bg-zinc-850 dark:bg-zinc-100 dark:text-zinc-900 text-white border-zinc-750 dark:border-zinc-200' 
                  : 'bg-zinc-50 dark:bg-zinc-900/30 dark:text-zinc-100 text-zinc-800 border-zinc-100 dark:border-zinc-800'
              }`}>
                {/* Bot Icon */}
                {!isUser && (
                  <div className="flex items-center gap-1.5 font-bold opacity-60 mb-2 uppercase tracking-wide text-[10px]">
                    <Bot className="w-3.5 h-3.5" />
                    <span>Recall AI Summary</span>
                  </div>
                )}
                
                {/* Parse lines with markdown paragraphs */}
                <div className="space-y-2 prose dark:prose-invert max-w-none text-left">
                  {msg.content.split('\n').map((para, i) => {
                    const trimmed = para.trim();
                    if (!trimmed) return null;
                    if (trimmed.startsWith('-')) {
                      return <li key={i} className="list-disc ml-4">{trimmed.substring(1).trim()}</li>;
                    }
                    if (trimmed.startsWith('1.')) {
                      return <li key={i} className="list-decimal ml-4">{trimmed.substring(2).trim()}</li>;
                    }
                    // Simple replacement of bold tags **
                    const boldParts = trimmed.split('**');
                    if (boldParts.length >= 3) {
                      return (
                        <p key={i}>
                          {boldParts[0]}
                          <strong>{boldParts[1]}</strong>
                          {boldParts.slice(2).join('')}
                        </p>
                      );
                    }
                    return <p key={i}>{trimmed}</p>;
                  })}
                </div>

                {/* Footnote citations lists, if generated */}
                {msg.citations && msg.citations.length > 0 && (
                  <div className="mt-3.5 pt-2.5 border-t border-zinc-100 dark:border-zinc-850 flex flex-col gap-1.5">
                    <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest block">Sources Cited:</span>
                    <div className="flex flex-col gap-1">
                      {msg.citations.map((cite, i) => (
                        <div key={i} className="flex items-center gap-2 text-[10px] text-zinc-500 dark:text-zinc-400">
                          <Link className="w-3 h-3 text-purple-400 shrink-0" />
                          <span className="font-semibold truncate">{cite.title}</span>
                          <span className="text-[9px] uppercase px-1 rounded bg-zinc-100 dark:bg-zinc-800 shrink-0">
                            {cite.type}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              
              <span className="text-[9px] text-zinc-400 mt-1 pl-2 pr-2">
                {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          );
        })}

        {/* Typing Placeholder Loader inside the chat thread */}
        {isLoading && (
          <div className="flex flex-col items-start max-w-full font-sans">
            <div className="p-4 rounded-2xl text-xs max-w-[85%] border bg-zinc-50 dark:bg-zinc-900/30 border-zinc-100 dark:border-zinc-800 flex items-center gap-2 text-zinc-500">
              <Loader2 className="w-4 h-4 animate-spin text-purple-500" />
              <span>Scanning cognitive vault indexes...</span>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Suggested RAG queries chip list */}
      {chatHistory.length === 1 && !isLoading && (
        <div className="flex flex-col gap-2 p-3.5 rounded-2xl bg-zinc-50/50 dark:bg-zinc-900/10 border border-zinc-100 dark:border-zinc-800 text-left shrink-0 my-2">
          <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" /> Suggested Queries:
          </span>
          <div className="flex flex-col gap-1.5 mt-1">
            {samplePrompts.map((p, idx) => (
              <button
                key={idx}
                onClick={() => selectSuggestedQuestion(p.q)}
                className="w-full text-left p-2 rounded-xl text-xs hover:bg-zinc-100/50 dark:hover:bg-zinc-900/60 transition-colors text-zinc-650 dark:text-zinc-350 bg-white dark:bg-zinc-950/20 border border-zinc-100 dark:border-zinc-805 cursor-pointer truncate"
              >
                {p.q}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input controller */}
      <form onSubmit={handleSubmit} className="relative flex items-center shrink-0 mt-2">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          disabled={isLoading}
          placeholder="Ask Recall AI about your saved vault..."
          className="w-full pl-4 pr-12 py-3.5 rounded-2xl border border-zinc-200 dark:border-zinc-805 dark:bg-zinc-950 bg-white shadow-sm dark:text-zinc-100 text-zinc-800 placeholder-zinc-400 dark:placeholder-zinc-500 text-xs focus:outline-none focus:ring-1 focus:ring-purple-500/20"
        />
        <button
          type="submit"
          disabled={!inputText.trim() || isLoading}
          className={`absolute right-2 p-3.5 rounded-xl cursor-pointer transition-colors ${
            inputText.trim() && !isLoading 
              ? `${accent.bg} text-white` 
              : 'text-zinc-300 dark:text-zinc-700'
          }`}
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
