'use client'

import { useState, useEffect } from 'react'

// Fake chat messages for the demo
const demoMessages = [
  { role: 'user', content: 'What are your key skills?' },
  { role: 'assistant', content: 'I specialize in Agentic AI systems, RAG pipelines, and Machine Learning. I have hands-on experience building autonomous agents, fine-tuning LLMs, and deploying production ML systems.' },
  { role: 'user', content: 'Tell me about a recent project' },
]

function TypingIndicator() {
  return (
    <div className="flex items-center gap-1 px-4 py-3">
      <div className="w-2 h-2 bg-emerald-500 rounded-full typing-dot"></div>
      <div className="w-2 h-2 bg-emerald-500 rounded-full typing-dot"></div>
      <div className="w-2 h-2 bg-emerald-500 rounded-full typing-dot"></div>
    </div>
  )
}

function ChatMessage({ role, content, delay }: { role: string; content: string; delay: number }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), delay)
    return () => clearTimeout(timer)
  }, [delay])

  if (!visible) return null

  const isUser = role === 'user'

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} animate-slide-in`}>
      <div
        className={`max-w-[80%] px-4 py-3 rounded-2xl ${
          isUser
            ? 'bg-emerald-600 text-white rounded-br-md'
            : 'bg-zinc-800 text-zinc-100 rounded-bl-md'
        }`}
      >
        {content}
      </div>
    </div>
  )
}

function MockChatInterface() {
  const [showTyping, setShowTyping] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setShowTyping(true), 2500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="bg-zinc-900/80 backdrop-blur-sm rounded-2xl border border-zinc-800 overflow-hidden shadow-2xl">
        {/* Chat header */}
        <div className="px-4 py-3 border-b border-zinc-800 flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-emerald-500 glow"></div>
          <span className="text-sm text-zinc-400">muskan-ai</span>
          <span className="text-xs text-zinc-600 ml-auto">powered by AI</span>
        </div>

        {/* Chat messages */}
        <div className="p-4 space-y-4 h-[300px] overflow-hidden">
          {demoMessages.map((msg, i) => (
            <ChatMessage key={i} role={msg.role} content={msg.content} delay={i * 800} />
          ))}
          {showTyping && (
            <div className="flex justify-start animate-slide-in">
              <div className="bg-zinc-800 rounded-2xl rounded-bl-md">
                <TypingIndicator />
              </div>
            </div>
          )}
        </div>

        {/* Chat input (disabled) */}
        <div className="p-4 border-t border-zinc-800">
          <div className="flex items-center gap-2 bg-zinc-800 rounded-xl px-4 py-3">
            <input
              type="text"
              placeholder="Ask me anything..."
              disabled
              className="flex-1 bg-transparent outline-none text-zinc-400 placeholder-zinc-600 cursor-not-allowed"
            />
            <button
              disabled
              className="p-2 rounded-lg bg-emerald-600/50 text-white/50 cursor-not-allowed"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-5 h-5"
              >
                <path d="M3.478 2.405a.75.75 0 00-.926.94l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.405z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function SocialLink({ href, label, icon }: { href: string; label: string; icon: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-zinc-800/50 hover:bg-zinc-800 border border-zinc-700/50 hover:border-zinc-600 transition-all text-zinc-300 hover:text-white"
    >
      {icon}
      <span className="text-sm">{label}</span>
    </a>
  )
}

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-16">
      {/* Hero section */}
      <div className="text-center mb-12">
        <div className="mb-6">
          <span className="inline-block px-3 py-1 text-xs font-medium bg-emerald-500/10 text-emerald-400 rounded-full border border-emerald-500/20">
            Coming Soon
          </span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-4">
          Hi, I'm <span className="gradient-text">Muskan</span>
        </h1>

        <p className="text-xl md:text-2xl text-zinc-400 mb-2">
          AI & Machine Learning Engineer
        </p>

        <p className="text-zinc-500 max-w-md mx-auto">
          Building intelligent systems with Agentic AI, RAG, and LLMs
        </p>
      </div>

      {/* Chat preview */}
      <div className="w-full max-w-2xl mb-12">
        <div className="text-center mb-6">
          <p className="text-sm text-zinc-500">
            Soon you'll be able to chat with my AI to learn about my experience
          </p>
        </div>
        <MockChatInterface />
      </div>

      {/* Teaser features */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl w-full mb-12">
        <div className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800 text-center">
          <div className="text-2xl mb-2">🤖</div>
          <h3 className="font-medium text-zinc-200 mb-1">Agentic AI</h3>
          <p className="text-sm text-zinc-500">Autonomous agent systems</p>
        </div>
        <div className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800 text-center">
          <div className="text-2xl mb-2">🔍</div>
          <h3 className="font-medium text-zinc-200 mb-1">RAG Systems</h3>
          <p className="text-sm text-zinc-500">Retrieval-augmented generation</p>
        </div>
        <div className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800 text-center">
          <div className="text-2xl mb-2">🧠</div>
          <h3 className="font-medium text-zinc-200 mb-1">Machine Learning</h3>
          <p className="text-sm text-zinc-500">End-to-end ML pipelines</p>
        </div>
      </div>

      {/* Social links - update these with your actual links */}
      <div className="flex flex-wrap justify-center gap-3">
        <SocialLink
          href="https://github.com/muskan"
          label="GitHub"
          icon={
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path
                fillRule="evenodd"
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                clipRule="evenodd"
              />
            </svg>
          }
        />
        <SocialLink
          href="https://linkedin.com/in/muskan"
          label="LinkedIn"
          icon={
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
          }
        />
        <SocialLink
          href="mailto:muskan@example.com"
          label="Email"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
          }
        />
      </div>

      {/* Footer */}
      <footer className="mt-16 text-center text-zinc-600 text-sm">
        <p>Full AI-powered portfolio under construction</p>
        <p className="mt-1">Built with Next.js, Vercel AI SDK, and RAG</p>
      </footer>
    </main>
  )
}
