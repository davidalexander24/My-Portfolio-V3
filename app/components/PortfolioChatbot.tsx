'use client'
import { useState, useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import { MAX_ANSWER_LENGTH, MAX_EXCHANGES, MAX_MESSAGE_LENGTH, UNAVAILABLE_MESSAGE } from '../data/chatLimits';
import {
  IoBriefcaseOutline,
  IoRocketOutline,
  IoCodeSlashOutline,
  IoMailOutline,
} from 'react-icons/io5';

// The markdown renderer is 42 KB of script, and only an answer needs it. It
// loads with the first question, long before the answer is there. If that
// fails, the answer is shown as plain text.
const loadAnswer = () => import('./Answer').catch(() => ({ default: ({ text }) => <p>{text}</p> }));
const Answer = dynamic(loadAnswer);

// Clickable starter cards shown in the empty state. Short labels + icons reuse
// sendMessage with the same question text as the bottom suggestion chips.
const starters = [
  { label: 'Experience', prompt: "What's David's experience?", icon: <IoBriefcaseOutline className="w-4 h-4" /> },
  { label: 'Projects', prompt: 'What projects has he built?', icon: <IoRocketOutline className="w-4 h-4" /> },
  { label: 'Tech stack', prompt: 'What technologies does he work with?', icon: <IoCodeSlashOutline className="w-4 h-4" /> },
  { label: 'Contact', prompt: 'How can I get in touch with him?', icon: <IoMailOutline className="w-4 h-4" /> },
];

export default function PortfolioChatbot() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const scrollRef = useRef(null);

  // Keep the conversation pinned to the latest message / typing indicator.
  // Scrolls the message container only (not the page).
  useEffect(() => {
    const el = scrollRef.current;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: calm ? 'auto' : 'smooth' });
  }, [messages, loading]);

  const sendMessage = async (text) => {
    if (loading || !text.trim()) return;
    loadAnswer();

    // The last few answers go along, so the assistant can follow up on them.
    const history = messages
      .flatMap((msg) => msg.exchange ?? [])
      .filter((exchange) => exchange.answer.length <= MAX_ANSWER_LENGTH)
      .slice(-MAX_EXCHANGES);

    setMessages(prev => [...prev, { role: 'user', text }]);
    setInputValue(''); 
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, history }),
        // The server answers or gives up before this; it's for a lost connection.
        signal: AbortSignal.timeout(20_000),
      });

      const data = await res.json();

      setMessages(prev => [...prev, res.ok
        ? {
            role: 'bot',
            text: data.text,
            exchange: { question: text, answer: data.text, signature: data.signature },
          }
        : { role: 'bot', text: data.error || UNAVAILABLE_MESSAGE }]);
    } catch {
      // No connection, no answer in time, or a reply that isn't ours.
      setMessages(prev => [...prev, { role: 'bot', text: UNAVAILABLE_MESSAGE }]);
    }
    
    setLoading(false);
  };

  // The starter cards disappear with the first question and Send switches off, and
  // the focus would be lost with them. It moves to the conversation, not to the
  // text field, because that opens the keyboard on a phone.
  const focusConversation = () => scrollRef.current?.focus({ preventScroll: true });

  const askStarter = (prompt) => {
    focusConversation();
    sendMessage(prompt);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (document.activeElement instanceof HTMLButtonElement) focusConversation();
    sendMessage(inputValue);
  };

  const suggestions = [
    "What's David's experience?",
    "What projects has he built?",
    "What technologies does he work with?",
    "What makes David stand out?",
    "How can I get in touch with him?"
  ];

  return (
    <section aria-labelledby="assistant" className="w-full pt-16 pb-20">
      <h2 id="assistant" className="text-[27px] md:text-[35px] inter-extrabold ml-2">Ask My AI Assistant</h2>
      <p className="grays2 text-sm md:text-base pb-6 ml-2 inter">
        Ask anything about my projects, experience, and technical background.
      </p>

      <div className="w-full grays3bg border grays3border rounded-3xl shadow-[0_12px_32px_rgba(0,0,0,0.28)] p-4 sm:p-5 text-white flex flex-col h-[540px]">
        <div
          ref={scrollRef}
          role="log"
          aria-label="Conversation"
          tabIndex={0}
          className="outline-none focus-visible:ring-2 focus-visible:ring-[#858585] rounded-xl flex-1 min-h-0 overflow-y-auto mb-4 pr-2 space-y-3 scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-transparent portfolio-scrollbar"
        >
          {messages.length === 0 && (
            <div className="min-h-full flex flex-col items-center justify-center text-center px-2 animate-fade-in">
              {/* monogram badge: breathing glow + slow light-sweep ring + gradient letter */}
              <div className="relative mb-4 w-16 h-16">
                {/* soft breathing glow */}
                <div
                  className="absolute inset-0 rounded-full bg-white/20 blur-xl animate-breathe-glow motion-reduce:animate-none"
                  aria-hidden="true"
                />
                {/* slow rotating light-sweep ring */}
                <div className="absolute inset-0 rounded-full overflow-hidden" aria-hidden="true">
                  <div
                    className="absolute inset-[-20%] animate-spin-slow motion-reduce:animate-none"
                    style={{
                      background:
                        'conic-gradient(from 0deg, transparent 0deg, rgba(255,255,255,0.7) 70deg, transparent 150deg, transparent 360deg)',
                    }}
                  />
                </div>
                {/* inner badge + gradient monogram */}
                <div className="absolute inset-[2px] grid place-items-center rounded-full bg-gradient-to-br from-[rgb(48,48,48)] to-[rgb(24,24,24)] border border-white/5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                  <span className="text-[26px] leading-none inter-extrabold bg-gradient-to-br from-white to-gray-400 bg-clip-text text-transparent [-webkit-background-clip:text]">
                    D
                  </span>
                </div>
              </div>

              <h3 className="text-lg sm:text-xl text-white inter-bold">Meet David&apos;s AI Assistant</h3>
              <p className="grays2 text-sm mt-1 mb-5 inter">Pick a question to get started, or ask your own.</p>

              {/* clickable starter cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full max-w-md">
                {starters.map((s, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => askStarter(s.prompt)}
                    className="group flex items-center gap-2.5 text-left grays border grays3border rounded-2xl px-3.5 py-3 transition-all duration-200 hover:bg-gray-800/80 hover:border-gray-500/70 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <span aria-hidden="true" className="grays2 shrink-0">{s.icon}</span>
                    <span className="text-sm text-gray-200 inter">{s.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[88%] px-4 py-2.5 text-sm sm:text-[15px] leading-relaxed inter ${
                  msg.role === 'user'
                    ? 'grays2bg text-white rounded-2xl rounded-br-none'
                    : 'grays text-gray-300 border grays3border rounded-2xl rounded-bl-none'
                }`}
              >
                <span className="sr-only">{msg.role === 'user' ? 'You: ' : 'Assistant: '}</span>
                {msg.role === 'bot' ? (
                  <div className="space-y-2">
                    <Answer text={msg.text} />
                  </div>
                ) : (
                  msg.text
                )}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex justify-start">
              <div className="grays text-gray-300 border grays3border rounded-2xl rounded-bl-none px-4 py-2.5 text-sm italic inter flex items-center gap-2">
                <span>David&apos;s AI is typing</span>
                <span className="flex gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-gray-400 typing-dot" />
                  <span className="w-1.5 h-1.5 rounded-full bg-gray-400 typing-dot [animation-delay:0.2s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-gray-400 typing-dot [animation-delay:0.4s]" />
                </span>
              </div>
            </div>
          )}
        </div>

        {messages.length > 0 && (
          <div className="flex shrink-0 overflow-x-auto gap-2 pb-2 mb-3 scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent portfolio-scrollbar">
            {suggestions.map((suggestion, i) => (
              <button
                key={i}
                type="button"
                onClick={() => sendMessage(suggestion)}
                aria-disabled={loading}
                className="whitespace-nowrap text-xs sm:text-sm inter grays border grays3border rounded-full px-3.5 py-2 text-gray-200 transition-all duration-200 hover:bg-gray-800/80 hover:border-gray-500/70 active:bg-gray-800 active:border-gray-400/80 focus:outline-none focus:ring-2 focus:ring-blue-500 aria-disabled:opacity-60 aria-disabled:cursor-not-allowed"
              >
                {suggestion}
              </button>
            ))}
          </div>
        )}

        <div className="shrink-0 border-t border-gray-700/50 pt-3">
          <form onSubmit={handleSubmit} className="flex gap-2 sm:gap-3">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask a question..."
              aria-label="Your question"
              maxLength={MAX_MESSAGE_LENGTH}
              className="flex-1 min-w-0 grays border border-gray-700/50 rounded-full px-4 py-2.5 text-sm sm:text-base text-gray-100 placeholder:text-gray-400 focus:outline-none focus:border-[#858585] focus:ring-2 focus:ring-[#858585]/20 transition-colors"
            />
            <button
              type="submit"
              disabled={loading || !inputValue.trim()}
              className="bg-[rgb(23,23,23)] hover:bg-gray-800/80 focus:outline-none focus:ring-2 focus:ring-blue-500 active:bg-gray-700 disabled:bg-[rgb(46,46,46)] disabled:text-gray-200 disabled:cursor-not-allowed disabled:opacity-60 text-white px-5 py-2.5 rounded-full text-sm sm:text-base font-semibold transition-all duration-200 shrink-0"
            >
              Send
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}