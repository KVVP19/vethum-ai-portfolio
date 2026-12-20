import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import {
  Sparkles,
  ArrowRight,
  Code2,
  Bot,
  ChevronDown,
  ArrowUp
} from 'lucide-react'
function App() {
  const roles = [
    'AI & Machine Learning Enthusiast',
    'Computer Science Undergraduate',
    'Aspiring Software Engineer',
    'Technology Explorer'
  ]

  const [roleIndex, setRoleIndex] = useState(0)
  const [typedText, setTypedText] = useState('')
  const [deleting, setDeleting] = useState(false)
  // Chatbot States
const [chatOpen, setChatOpen] = useState(false)

const [messages, setMessages] = useState([
  {
    role: 'assistant',
    content: "Hi! I'm Vethum's AI assistant. Ask me anything about Vethum, his projects, education, or technical interests!"
  }
])

const [userInput, setUserInput] = useState('')

  useEffect(() => {
    const currentRole = roles[roleIndex]

    let delay = deleting ? 45 : 90

    if (!deleting && typedText === currentRole) {
      delay = 1500
    }

    const timer = setTimeout(() => {
      if (!deleting && typedText === currentRole) {
        setDeleting(true)
      } else if (deleting && typedText === '') {
        setDeleting(false)
        setRoleIndex((prev) => (prev + 1) % roles.length)
      } else if (deleting) {
        setTypedText(currentRole.substring(0, typedText.length - 1))
      } else {
        setTypedText(currentRole.substring(0, typedText.length + 1))
      }
    }, delay)

    return () => clearTimeout(timer)
  }, [typedText, deleting, roleIndex])
  // Send Message Function
const handleSendMessage = async () => {
  if (!userInput.trim()) return

  const currentMessage = userInput.trim()

  setMessages((prev) => [
    ...prev,
    {
      role: 'user',
      content: currentMessage
    }
  ])

  setUserInput('')

  try {
    const API_URL = import.meta.env.VITE_API_URL || 'https://vethum-ai-backend.vercel.app'
    const response = await fetch(`${API_URL}/api/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        message: currentMessage
      })
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.error || 'Something went wrong')
    }

    setMessages((prev) => [
      ...prev,
      {
        role: 'assistant',
        content: data.reply
      }
    ])

  } catch (error) {
    setMessages((prev) => [
      ...prev,
      {
        role: 'assistant',
        content: 'Sorry, I could not connect to the server. Please try again.'
      }
    ])
  }
}
return (
  
<main className="min-h-screen overflow-hidden bg-[#050816] text-white">

  {/* Navigation */}
  <nav className="flex items-center justify-between px-8 py-6">
    <h2 className="text-2xl font-bold">
      Vethum<span className="text-violet-400">AI.</span>
    </h2>

    <div className="hidden gap-8 text-sm text-gray-300 md:flex">
      <a href="#home" className="hover:text-violet-400">Home</a>
      <a href="#about" className="hover:text-violet-400">About</a>
      <a href="#projects" className="hover:text-violet-400">Projects</a>
      <a href="#contact" className="hover:text-violet-400">Contact</a>
    </div>

    <a
      href="#contact"
      className="rounded-full border border-violet-400/40 px-5 py-2 text-sm transition hover:bg-violet-500/20"
    >
      Let's Connect
    </a>
  </nav>

  {/* Hero Section */}
  <section
    id="home"
    className="relative flex min-h-[85vh] flex-col items-center justify-center px-6 text-center"
  >

    <div className="pointer-events-none absolute left-1/2 top-1/2 -z-0 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/20 blur-[120px]" />
    {/* Floating AI Particles */}
<div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">

  {[...Array(18)].map((_, i) => (
    <motion.span
      key={i}
      className="absolute h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_12px_3px_rgba(34,211,238,0.7)]"
      style={{
        left: `${5 + (i * 17) % 90}%`,
        top: `${8 + (i * 23) % 80}%`,
      }}
      animate={{
        y: [0, -25, 0],
        opacity: [0.3, 1, 0.3],
        scale: [0.8, 1.3, 0.8],
      }}
      transition={{
        duration: 3 + (i % 4),
        repeat: Infinity,
        ease: "easeInOut",
        delay: i * 0.2,
      }}
    />
  ))}

</div>
{/* Floating Tech Icons */}
<div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">

  {[
    { icon: '🤖', left: '12%', top: '25%', delay: 0 },
    { icon: '💻', left: '82%', top: '20%', delay: 1 },
    { icon: '⚡', left: '18%', top: '75%', delay: 2 },
    { icon: '🧠', left: '85%', top: '70%', delay: 1.5 },
  ].map((item, i) => (

    <motion.div
      key={i}
      className="absolute text-3xl opacity-40 md:text-4xl"
      style={{
        left: item.left,
        top: item.top,
      }}
      animate={{
        y: [0, -20, 0],
        rotate: [0, 8, -8, 0],
      }}
      transition={{
        duration: 5,
        repeat: Infinity,
        ease: "easeInOut",
        delay: item.delay,
      }}
    >
      {item.icon}
    </motion.div>

  ))}

</div>

    <motion.div
      initial={{ opacity: 0, y: 35 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      className="relative z-10"
    >

      <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-5 py-2 text-sm text-violet-300">
        <Sparkles size={16} />
       
        AI-Powered Developer Portfolio
      </div>

      <p className="mb-4 text-lg text-gray-400">
        Hello, I'm
      </p>

      <h1 className="text-5xl font-extrabold tracking-tight md:text-7xl">
        K. Vethum Vidunil
        <span className="mt-2 block bg-gradient-to-r from-violet-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
          Perera
        </span>
      </h1>

      <div className="mt-7 flex min-h-9 items-center justify-center text-xl font-medium text-cyan-300 md:text-2xl">

  <span>{typedText}</span>

  <span className="ml-1 animate-pulse text-violet-400">|</span>

</div>
      <p className="mx-auto mt-4 max-w-xl leading-8 text-gray-500">
        Exploring Artificial Intelligence, Software Engineering and building meaningful technology.
      </p>

      {/* Action Buttons */}
      <div className="mt-9 flex flex-wrap justify-center gap-4">

        <a
          href="#projects"
          className="flex items-center gap-2 rounded-full bg-violet-600 px-7 py-3 font-medium transition hover:bg-violet-500"
        >
          Explore My Work
          <ArrowRight size={18} />
        </a>

        <a
          href="#contact"
          className="rounded-full border border-gray-700 px-7 py-3 font-medium transition hover:border-violet-400 hover:bg-violet-500/10"
        >
          Contact Me
        </a>

      </div>

      {/* Social Links */}
      <div className="mt-10 flex justify-center gap-6 text-gray-400">

        <a
          href="https://github.com/"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          className="transition hover:text-white"
        >
          <Code2 size={24} />
        </a>

        <a
          href="https://linkedin.com/"
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
          className="transition hover:text-white"
        >
          <Bot size={24} />
        </a>

      </div>

    </motion.div>

    {/* Scroll Indicator */}
    <motion.a
      href="#about"
      animate={{ y: [0, 10, 0] }}
      transition={{ duration: 2, repeat: Infinity }}
      className="absolute bottom-8 text-gray-500 hover:text-violet-400"
      aria-label="Scroll to About section"
    >
      <ChevronDown size={28} />
    </motion.a>

  </section>

  {/* About Section */}
<section id="about" className="px-6 py-24">

  <div className="mx-auto max-w-6xl">

    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="mb-14 text-center"
    >
      <p className="mb-3 text-sm uppercase tracking-[0.3em] text-violet-400">
        Get To Know Me
      </p>

      <h2 className="text-4xl font-bold md:text-5xl">
        About <span className="text-violet-400">Me</span>
      </h2>

    </motion.div>

    <div className="grid items-center gap-10 md:grid-cols-2">

      {/* Profile Card */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="rounded-3xl border border-violet-500/20 bg-white/[0.03] p-8 text-center backdrop-blur-xl"
      >

       <motion.div
  animate={{
    boxShadow: [
      "0 0 15px rgba(139, 92, 246, 0.4)",
      "0 0 30px rgba(34, 211, 238, 0.6)",
      "0 0 15px rgba(139, 92, 246, 0.4)",
    ],
  }}
  transition={{
    duration: 3,
    repeat: Infinity,
    ease: "easeInOut",
  }}
  className="mx-auto mb-6 h-40 w-40 rounded-full border-2 border-violet-400 p-1"
>
  <img
    src="/44.jpeg"
    alt="K. Vethum Vidunil Perera"
    className="h-full w-full rounded-full object-cover object-top"
  />
</motion.div>

        <h3 className="text-2xl font-bold">
          K. Vethum Vidunil Perera
        </h3>

        <p className="mt-3 text-violet-300">
          Computer Science Undergraduate
        </p>
        {/* University Badge */}
<motion.div
  whileHover={{ scale: 1.05 }}
  className="mx-auto mt-5 inline-flex items-center gap-3 rounded-full border border-yellow-400/30 bg-white/5 px-5 py-2"
>
  <img
    src="/kelaniya-logo.png"
    alt="University of Kelaniya Logo"
    className="h-10 w-10 object-contain"
  />

  <span className="text-sm font-medium text-white">
    University of Kelaniya, Sri Lanka
  </span>
</motion.div>

        <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-green-500/20 bg-green-500/10 px-4 py-2 text-sm text-green-400">
          <span className="h-2 w-2 rounded-full bg-green-400" />
          Learning & Building
        </div>

      </motion.div>

      {/* Introduction */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >

       {/* Education Card */}
<motion.div
  whileHover={{ y: -5 }}
  className="mb-6 rounded-2xl border border-violet-500/20 bg-violet-500/5 p-5"
>
  <div className="flex items-center gap-3">
    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white p-2">
      <img
        src="/kelaniya-logo.png"
        alt="University of Kelaniya Logo"
        className="h-full w-full object-contain"
      />
    </div>

    <div>
      <h4 className="font-semibold text-white">
        BSc (Hons) Computer Science
      </h4>

      <p className="mt-1 text-sm text-gray-400">
        University of Kelaniya
      </p>

      <p className="mt-1 text-xs text-cyan-400">
        Undergraduate · First Year
      </p>
    </div>
  </div>
</motion.div>

<h3 className="mb-5 text-3xl font-bold">
  My Journey
</h3>

        <p className="leading-8 text-gray-400">
          I'm a Computer Science undergraduate at the University of
          Kelaniya, Sri Lanka. I'm passionate about exploring technology
          and understanding how intelligent systems work.
        </p>

        <p className="mt-4 leading-8 text-gray-400">
          My current interests include Artificial Intelligence,
          Machine Learning and Software Engineering. I enjoy learning
          new concepts and applying them through practical projects.
        </p>

        <h4 className="mb-4 mt-8 text-lg font-semibold text-white">
          Areas of Interest
        </h4>

        <div className="flex flex-wrap gap-3">

          {[
            'Artificial Intelligence',
            'Machine Learning',
            'Software Engineering',
            'Web Development',
            'Blockchain'
          ].map((skill) => (

            <span
              key={skill}
              className="rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-2 text-sm text-violet-300 transition hover:border-violet-400 hover:bg-violet-500/20"
            >
              {skill}
            </span>

          ))}

        </div>

      </motion.div>

    </div>

  </div>

</section>

  {/* Projects Section */}
  <section id="projects" className="px-8 py-24">

    <div className="mx-auto max-w-5xl">

      <div className="mb-12 text-center">
        <p className="mb-3 text-sm uppercase tracking-[0.3em] text-cyan-400">
          My Work
        </p>

        <h2 className="text-4xl font-bold md:text-5xl">
          Featured Projects
        </h2>
      </div>

      <div className="grid gap-6 md:grid-cols-2">

        <motion.div
  whileHover={{ y: -10, scale: 1.02 }}
  transition={{ duration: 0.3 }}
  className="group rounded-3xl border border-violet-500/20 bg-white/[0.03] p-8 backdrop-blur-xl transition hover:border-violet-400/60 hover:shadow-[0_0_35px_rgba(139,92,246,0.15)]"
>
  <div className="mb-6 flex items-center justify-between">
    <Bot size={36} className="text-violet-400" />

    <span className="rounded-full border border-green-400/30 bg-green-400/10 px-3 py-1 text-xs text-green-400">
      Completed
    </span>
  </div>

  <h3 className="mb-3 text-2xl font-bold text-white">
    TrustFund
  </h3>

  <p className="leading-7 text-gray-400">
    A transparent donation platform developed for UniHack 2026,
    exploring blockchain technology and secure donation verification.
  </p>

  <div className="mt-6 flex flex-wrap gap-2">
    {['Blockchain', 'React', 'Node.js', 'Cardano'].map((tech) => (
      <span
        key={tech}
        className="rounded-full border border-violet-400/20 bg-violet-400/10 px-3 py-1 text-xs text-violet-300"
      >
        {tech}
      </span>
    ))}
  </div>

  <div className="mt-8 flex flex-wrap gap-3">
    <a
      href="https://github.com/CoinCeylon/Trust-Fund"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-violet-500"
    >
      <Code2 size={18} />
      GitHub
    </a>

    <a
      href="https://youtu.be/ZM3A7QxuKvY"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-5 py-3 text-sm font-medium text-cyan-300 transition hover:bg-cyan-400/20"
    >
      <ArrowRight size={18} />
      Live Demo
    </a>
  </div>
</motion.div>
        <div className="rounded-3xl border border-cyan-500/20 bg-white/[0.03] p-8 transition hover:-translate-y-2 hover:border-cyan-400/50">

          <Sparkles size={32} className="mb-5 text-cyan-400" />

          <h3 className="mb-3 text-2xl font-semibold">
            More Projects Coming
          </h3>

          <p className="leading-7 text-gray-400">
            I'm continuously learning and developing new projects.
            More experiments and applications will appear here.
          </p>

          <span className="mt-6 inline-block text-sm text-cyan-300">
            Learning · Building · Exploring
          </span>

        </div>

      </div>

    </div>

  </section>

  {/* Contact Section */}
<section id="contact" className="px-8 py-24">

  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.7 }}
    className="mx-auto max-w-4xl rounded-3xl border border-violet-500/20 bg-gradient-to-br from-violet-500/10 to-cyan-500/5 p-10 text-center backdrop-blur-xl md:p-16"
  >

    <motion.div
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 3, repeat: Infinity }}
    >
      <Sparkles size={40} className="mx-auto mb-6 text-violet-400" />
    </motion.div>

    <p className="mb-3 text-sm uppercase tracking-[0.3em] text-cyan-400">
      Get In Touch
    </p>

    <h2 className="mb-5 text-4xl font-bold md:text-5xl">
      Let's Connect
    </h2>

    <p className="mx-auto mb-10 max-w-2xl leading-8 text-gray-400">
      Interested in Artificial Intelligence, Machine Learning,
      Software Development and meaningful technology projects?
      I'd love to connect, exchange ideas and learn together.
    </p>

    <div className="flex flex-wrap justify-center gap-4">

      <motion.a
        whileHover={{ scale: 1.07, y: -4 }}
        whileTap={{ scale: 0.95 }}
        href="mailto:your-email@example.com"
        className="rounded-full bg-violet-600 px-7 py-3 font-medium text-white transition hover:bg-violet-500"
      >
        Email Me <ArrowRight size={17} className="ml-2 inline" />
      </motion.a>

      <motion.a
        whileHover={{ scale: 1.07, y: -4 }}
        whileTap={{ scale: 0.95 }}
        href="https://linkedin.com/"
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-full border border-cyan-400/40 bg-cyan-400/10 px-7 py-3 font-medium text-cyan-300 transition hover:bg-cyan-400/20"
      >
        LinkedIn
      </motion.a>

      <motion.a
        whileHover={{ scale: 1.07, y: -4 }}
        whileTap={{ scale: 0.95 }}
        href="https://github.com/"
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-full border border-violet-400/40 bg-violet-400/10 px-7 py-3 font-medium text-violet-300 transition hover:bg-violet-400/20"
      >
        GitHub
      </motion.a>

    </div>

    <div className="mt-12 border-t border-white/10 pt-6">
      <p className="text-sm text-gray-500">
        Open to learning, collaboration and new opportunities.
      </p>
    </div>

  </motion.div>

</section>

 {/* Footer */}
<footer className="relative overflow-hidden border-t border-white/10 bg-[#050816] px-8 py-12">

  <div className="mx-auto max-w-6xl">

    <div className="grid gap-10 md:grid-cols-3">

      {/* Brand */}
      <div>
        <h3 className="text-2xl font-bold">
          Vethum<span className="text-violet-400">AI</span>
        </h3>

        <p className="mt-4 max-w-xs text-sm leading-7 text-gray-400">
          Exploring Artificial Intelligence, Machine Learning
          and the future of technology.
        </p>
      </div>

      {/* Quick Links */}
      <div>
        <h4 className="mb-4 font-semibold text-white">
          Quick Links
        </h4>

        <div className="flex flex-col gap-3 text-sm text-gray-400">
          <a href="#home" className="transition hover:text-cyan-400">Home</a>
          <a href="#about" className="transition hover:text-cyan-400">About</a>
          <a href="#projects" className="transition hover:text-cyan-400">Projects</a>
          <a href="#contact" className="transition hover:text-cyan-400">Contact</a>
        </div>
      </div>

      {/* Social Links */}
      <div>
        <h4 className="mb-4 font-semibold text-white">
          Connect With Me
        </h4>

        <div className="flex gap-4">
          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="rounded-xl border border-white/10 bg-white/5 p-3 text-gray-300 transition hover:border-violet-400 hover:text-violet-400"
          >
            <Code2 size={21} />
          </a>

          <a
            href="https://linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="rounded-xl border border-white/10 bg-white/5 p-3 text-gray-300 transition hover:border-cyan-400 hover:text-cyan-400"
          >
            <Bot size={21} />
          </a>
        </div>
      </div>

    </div>

    {/* Bottom */}
    <div className="mt-12 border-t border-white/10 pt-6 text-center">

      <p className="text-sm text-gray-500">
        © {new Date().getFullYear()} K. Vethum Vidunil Perera.
        All rights reserved.
      </p>

      <p className="mt-2 text-xs text-gray-600">
        Designed & Developed with passion.
      </p>

    </div>

  </div>

</footer>
{/* Back To Top Button */}
<motion.a
  href="#home"
  initial={{ opacity: 0, scale: 0 }}
  animate={{ opacity: 1, scale: 1 }}
  whileHover={{ scale: 1.15, y: -5 }}
  whileTap={{ scale: 0.9 }}
  className="fixed bottom-7 right-7 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-violet-400/40 bg-violet-600 text-white shadow-[0_0_20px_rgba(139,92,246,0.4)] transition hover:bg-violet-500"
  aria-label="Back to top"
>
  <ArrowUp size={22} />
</motion.a>
{/* AI Chatbot */}
<div className="fixed bottom-24 right-6 z-50">

  {/* Chat Window */}
  {chatOpen && (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      className="mb-4 flex h-[450px] w-[350px] flex-col overflow-hidden rounded-2xl border border-violet-500/30 bg-[#0b1020] shadow-2xl shadow-violet-500/20"
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/10 bg-violet-600/20 p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-500">
            <Bot size={22} className="text-white" />
          </div>

          <div>
            <h3 className="font-semibold text-white">
              Vethum AI Assistant
            </h3>
            <p className="text-xs text-green-400">
              Online
            </p>
          </div>
        </div>

        <button
          onClick={() => setChatOpen(false)}
          className="text-gray-400 transition hover:text-white"
        >
          ✕
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 space-y-4 overflow-y-auto p-4">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex ${
              message.role === 'user'
                ? 'justify-end'
                : 'justify-start'
            }`}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm ${
                message.role === 'user'
                  ? 'bg-violet-600 text-white'
                  : 'bg-white/10 text-gray-200'
              }`}
            >
              {message.content}
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="flex gap-2 border-t border-white/10 p-3">
        <input
          type="text"
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          onKeyDown={(e) => {
  if (e.key === 'Enter') handleSendMessage()
}}
          placeholder="Ask me anything..."
          className="min-w-0 flex-1 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-gray-500 focus:border-violet-500"
        />

        <button
  onClick={handleSendMessage}
  className="rounded-xl bg-violet-600 px-4 text-white transition hover:bg-violet-500"
>
  <ArrowRight size={20} />
</button>
      </div>
    </motion.div>
  )}

  {/* Floating Button */}
  <motion.button
    whileHover={{ scale: 1.1 }}
    whileTap={{ scale: 0.9 }}
    onClick={() => setChatOpen(!chatOpen)}
    className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-lg shadow-violet-500/30"
  >
    {chatOpen ? (
      <span className="text-2xl">✕</span>
    ) : (
      <Bot size={30} />
    )}
  </motion.button>

</div>
</main>

)
}

export default App