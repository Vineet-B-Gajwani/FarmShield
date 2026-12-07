import React, { useState, useRef, useEffect } from 'react';
import { 
  MdSmartToy, MdSend, MdPerson, MdDeleteSweep, MdAutoAwesome, 
  MdMic, MdMicOff, MdVolumeUp, MdVolumeOff, MdPause, MdPlayArrow, MdStop 
} from 'react-icons/md';
import { useAuth } from '../../contexts/AuthContext';
import { chatService } from '../../services/chatService';
import { riskAssessmentService, antibioticService } from '../../services/dashboardService';
import { useSpeechRecognition } from '../../hooks/useSpeechRecognition';
import { useTextToSpeech } from '../../hooks/useTextToSpeech';
import toast from 'react-hot-toast';

// Simple markdown-like renderer for chat messages
const renderMessage = (text) => {
  const lines = text.split('\n');
  return lines.map((line, i) => {
    if (line.startsWith('**') && line.endsWith('**')) {
      return <p key={i} className="font-bold text-primary-700 dark:text-primary-400 mt-2">{line.replace(/\*\*/g, '')}</p>;
    }
    if (line.includes('**')) {
      const parts = line.split(/\*\*(.*?)\*\*/g);
      return (
        <p key={i} className="leading-relaxed">
          {parts.map((p, j) => j % 2 === 1 ? <strong key={j} className="text-primary-700 dark:text-primary-400">{p}</strong> : p)}
        </p>
      );
    }
    if (line.startsWith('|') && line.endsWith('|')) {
      const cells = line.split('|').filter(Boolean).map((c) => c.trim());
      if (cells.every((c) => c === '---' || c === '')) return null;
      return (
        <div key={i} className="flex gap-1 text-xs border-b border-gray-200 dark:border-gray-600 py-1">
          {cells.map((c, j) => <span key={j} className={`flex-1 ${j === 0 ? 'font-semibold' : ''}`}>{c}</span>)}
        </div>
      );
    }
    if (line.trim() === '') return <br key={i} />;
    return <p key={i} className="leading-relaxed">{line}</p>;
  });
};

const suggestedQuestions = [
  'How do I improve farm biosecurity?',
  'What vaccines are due this month?',
  'How do I isolate sick animals?',
  'How can I prevent mastitis?',
  'What should I feed young piglets?',
  'What are symptoms of Newcastle Disease?',
  'How long is the withdrawal period after antibiotics?'
];

const languages = [
  { code: 'en', name: 'English' },
  { code: 'hi', name: 'Hindi (हिंदी)' },
  { code: 'kn', name: 'Kannada (ಕನ್ನಡ)' },
  { code: 'ta', name: 'Tamil (தமிழ்)' },
  { code: 'te', name: 'Telugu (తెలుగు)' },
  { code: 'mr', name: 'Marathi (मराठी)' },
];

const Chatbot = () => {
  const { user } = useAuth();
  
  // Persist language choice in localStorage
  const [language, setLanguage] = useState(() => localStorage.getItem('chatbot_lang') || 'en');
  
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [farmContext, setFarmContext] = useState({});
  const [loadingHistory, setLoadingHistory] = useState(true);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const { isListening, transcript, setTranscript, toggleListening, isSupported: speechSupported } = useSpeechRecognition(language);
  const { speak, pause, resume, stop, isSpeaking, isPaused, currentMessageId } = useTextToSpeech();

  const scrollToBottom = () => messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });

  useEffect(() => { scrollToBottom(); }, [messages, typing]);

  useEffect(() => {
    localStorage.setItem('chatbot_lang', language);
  }, [language]);

  // Sync speech transcript to input
  useEffect(() => {
    if (transcript) {
      setInput(transcript);
    }
  }, [transcript]);

  useEffect(() => {
    const initChat = async () => {
      try {
        setLoadingHistory(true);
        // Load context
        const [assessments, antibiotics] = await Promise.all([
          riskAssessmentService.getAll().catch(() => []),
          antibioticService.getAll().catch(() => [])
        ]);
        
        const latestRisk = assessments.length > 0 ? assessments[assessments.length - 1].risk_level : 'None';
        const activeMeds = antibiotics.filter(a => a.compliance_status === 'Active').map(a => a.medicine_name).join(', ') || 'None';
        
        setFarmContext({
          farmName: user?.farm_name,
          animalType: user?.animal_type,
          animalCount: user?.animal_count,
          latestRiskAssessment: latestRisk,
          currentAntibiotics: activeMeds
        });

        // Load history
        const history = await chatService.getHistory();
        if (history && history.length > 0) {
          const formattedHistory = [];
          history.forEach(item => {
            formattedHistory.push({
              id: item.id + '_u',
              role: 'user',
              text: item.question,
              time: new Date(item.created_at).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
            });
            formattedHistory.push({
              id: item.id + '_a',
              role: 'ai',
              text: item.answer,
              time: new Date(item.created_at).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
            });
          });
          setMessages(formattedHistory);
        } else {
          // Welcome message
          setMessages([{
            id: 'welcome',
            role: 'ai',
            text: `🌾 Hello ${user?.name?.split(' ')[0] || 'Farmer'}! I'm your AI farming assistant.\n\nAsk me anything about livestock health, biosecurity, and farm management!`,
            time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
          }]);
        }
      } catch (error) {
        console.error(error);
        toast.error('Failed to load chat history');
      } finally {
        setLoadingHistory(false);
      }
    };
    initChat();
  }, [user]);

  const sendMessage = async (text) => {
    const q = (text || input).trim();
    if (!q) return;
    
    setInput('');
    setTranscript('');
    
    if (isListening) toggleListening(); // Stop mic if sending

    const userMsg = {
      id: Date.now() + '_u',
      role: 'user',
      text: q,
      time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages((prev) => [...prev, userMsg]);
    setTyping(true);

    try {
      const response = await chatService.sendMessage({
        message: q,
        language,
        userId: user.id,
        farmContext
      });

      const aiMsg = {
        id: Date.now() + '_a',
        role: 'ai',
        text: response.answer,
        time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, aiMsg]);
    } catch (error) {
      console.error(error);
      toast.error('Failed to get AI response.');
      setMessages((prev) => [...prev, {
        id: Date.now() + '_err',
        role: 'ai',
        text: 'Sorry, I encountered an error while processing your request. Please try again.',
        time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
      }]);
    } finally {
      setTyping(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  };

  const clearHistory = async () => {
    try {
      await chatService.clearHistory();
      setMessages([{
        id: Date.now() + '_w',
        role: 'ai',
        text: 'Chat history cleared. How can I help you today?',
        time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
      }]);
      toast.success('Chat cleared');
    } catch (error) {
      console.error(error);
      toast.error('Failed to clear history');
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] max-h-[800px]">
      {/* Header */}
      <div className="flex items-center justify-between mb-4 flex-wrap gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-violet-600 rounded-2xl flex items-center justify-center shadow-md">
            <MdSmartToy className="text-white text-xl" />
          </div>
          <div>
            <h1 className="section-title flex items-center gap-1.5">
              AI Chatbot <MdAutoAwesome className="text-yellow-500 text-sm" />
            </h1>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <p className="text-xs text-gray-500 dark:text-gray-400">Online · Farming Expert AI</p>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <select 
            className="input py-1.5 px-3 text-sm min-w-[120px] rounded-lg border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            {languages.map(lang => (
              <option key={lang.code} value={lang.code}>{lang.name}</option>
            ))}
          </select>
          <button onClick={clearHistory} className="btn-secondary text-xs py-2 px-3">
            <MdDeleteSweep className="text-lg" /> Clear
          </button>
        </div>
      </div>

      <div className="flex flex-1 gap-4 min-h-0 flex-col xl:flex-row">
        {/* Chat Window */}
        <div className="flex flex-col flex-1 card p-0 overflow-hidden min-h-[400px]">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4">
            {loadingHistory ? (
              <div className="flex justify-center items-center h-full text-gray-400">Loading history...</div>
            ) : messages.map((msg) => (
              <div key={msg.id} className={`flex gap-3 animate-fade-in ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                {/* Avatar */}
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${msg.role === 'ai' ? 'bg-gradient-to-br from-purple-500 to-violet-600' : 'bg-gradient-to-br from-green-400 to-emerald-600'}`}>
                  {msg.role === 'ai' ? <MdSmartToy className="text-white text-sm" /> : <MdPerson className="text-white text-sm" />}
                </div>

                <div className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'} max-w-[85%]`}>
                  <div className={msg.role === 'user' ? 'chat-message-user' : 'chat-message-ai'}>
                    {msg.role === 'ai' ? (
                      <div className="space-y-1 text-sm">{renderMessage(msg.text)}</div>
                    ) : (
                      <p className="text-sm">{msg.text}</p>
                    )}
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[10px] text-gray-400 px-1">{msg.time}</span>
                    {msg.role === 'ai' && (
                      <div className="flex items-center gap-1">
                        {currentMessageId === msg.id && isSpeaking ? (
                          <>
                            {isPaused ? (
                              <button onClick={resume} className="text-gray-400 hover:text-primary-500 p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                                <MdPlayArrow size={14} />
                              </button>
                            ) : (
                              <button onClick={pause} className="text-gray-400 hover:text-primary-500 p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                                <MdPause size={14} />
                              </button>
                            )}
                            <button onClick={stop} className="text-gray-400 hover:text-red-500 p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                              <MdStop size={14} />
                            </button>
                          </>
                        ) : (
                          <button onClick={() => speak(msg.text, language, msg.id)} className="text-gray-400 hover:text-primary-500 p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors" title="Read aloud">
                            <MdVolumeUp size={14} />
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {/* Typing indicator */}
            {typing && (
              <div className="flex gap-3 animate-fade-in">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center flex-shrink-0">
                  <MdSmartToy className="text-white text-sm" />
                </div>
                <div className="chat-message-ai flex items-center gap-1.5 py-4">
                  <div className="typing-dot" />
                  <div className="typing-dot" />
                  <div className="typing-dot" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="border-t border-gray-100 dark:border-gray-800 p-3 md:p-4 bg-gray-50/50 dark:bg-gray-900/50">
            <div className="flex gap-2 items-end">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => {
                  setInput(e.target.value);
                  if (isListening && !e.target.value) setTranscript('');
                }}
                onKeyDown={handleKeyDown}
                placeholder={isListening ? "Listening..." : "Ask about livestock health, diseases, treatments..."}
                className="input flex-1 resize-none min-h-[44px] max-h-[120px] py-3 text-sm bg-white dark:bg-gray-800"
                rows={1}
                disabled={typing}
              />
              {speechSupported && (
                <button
                  onClick={toggleListening}
                  disabled={typing}
                  className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-200 flex-shrink-0 ${
                    isListening 
                      ? 'bg-red-500 hover:bg-red-600 text-white mic-pulse shadow-lg shadow-red-500/30' 
                      : 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-200'
                  }`}
                  title={isListening ? "Stop listening" : "Start voice input"}
                >
                  {isListening ? <MdMicOff className="text-lg" /> : <MdMic className="text-lg" />}
                </button>
              )}
              <button
                onClick={() => sendMessage()}
                disabled={!input.trim() || typing}
                className="w-11 h-11 bg-primary-600 hover:bg-primary-700 disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-xl flex items-center justify-center transition-all duration-200 hover:shadow-md flex-shrink-0"
              >
                <MdSend className="text-lg pl-0.5" />
              </button>
            </div>
            <p className="text-[10px] text-gray-400 mt-1.5 flex justify-between">
              <span>Press Enter to send · Shift+Enter for new line</span>
              {!speechSupported && <span className="text-amber-500">Voice input not supported in this browser</span>}
            </p>
          </div>
        </div>

        {/* Suggestions Sidebar */}
        <div className="flex xl:flex-col gap-3 xl:w-72 flex-shrink-0 overflow-x-auto xl:overflow-y-auto pb-2 xl:pb-0">
          <div className="card min-w-[280px] xl:min-w-0">
            <p className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">
              💡 Suggested Questions
            </p>
            <div className="space-y-2 flex xl:block gap-2 xl:gap-0 overflow-x-auto xl:overflow-visible">
              {suggestedQuestions.map((q) => (
                <button
                  key={q}
                  onClick={() => sendMessage(q)}
                  disabled={typing}
                  className="xl:w-full flex-shrink-0 xl:flex-shrink text-left text-xs text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-primary-50 dark:hover:bg-primary-900/20 px-3 py-2.5 rounded-xl border border-gray-100 dark:border-gray-800 transition-all duration-200 disabled:opacity-50 whitespace-nowrap xl:whitespace-normal mb-0 xl:mb-2"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chatbot;
