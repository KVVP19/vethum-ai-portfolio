import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { vethumKnowledge } from './knowledge'

dotenv.config()

const app = express()
const PORT = Number(process.env.PORT) || 5000

app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173'
}))
app.use(express.json())

app.get('/', (req, res) => {
  res.json({
    message: 'Vethum AI Backend is running!'
  })
})

app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    message: 'Server is healthy'
  })
})
app.post('/api/chat', (req, res) => {
  const { message } = req.body

  if (!message || typeof message !== 'string') {
    return res.status(400).json({
      error: 'Please provide a valid message.'
    })
  }

  const question = message
  .toLowerCase()
  .replace(/[^\w\s]/g, '')
  .trim()
  let reply = "I'm not sure about that yet. You can ask me about Vethum, his education, skills, interests, or projects."
 if (
  question.includes('thank you') ||
  question.includes('thanks') ||
  question.includes('thank')
) {
  reply = "You're welcome! Feel free to ask me anything else about Vethum."
}

else if (
  question === 'hi' ||
  question === 'hello' ||
  question === 'hey' ||
  question.includes('good morning') ||
  question.includes('good afternoon') ||
  question.includes('good evening')
) {
  reply = "Hello! Welcome to Vethum's portfolio. How can I help you today?"
}

  if (
    question.includes('who is vethum') ||
    question.includes('about vethum')
  ) {
    reply = `${vethumKnowledge.personal.name} is a ${vethumKnowledge.personal.role} at ${vethumKnowledge.personal.university}.`
  }

 else if (
  question.includes('education') ||
  question.includes('university') ||
  question.includes('degree') ||
  question.includes('study') ||
  question.includes('studying') ||
  question.includes('college') ||
  question.includes('where does he learn')
) {
  reply = `Vethum is studying ${vethumKnowledge.personal.degree} at ${vethumKnowledge.personal.university}.`
}

  else if (
  question.includes('skill') ||
  question.includes('programming') ||
  question.includes('technology') ||
  question.includes('technologies') ||
  question.includes('language') ||
  question.includes('languages') ||
  question.includes('tools') ||
  question.includes('tech stack') ||
  question.includes('know') ||
  question.includes('proficient')
) {
  reply = `Vethum's listed technical skills include: ${vethumKnowledge.skills.join(', ')}.`
}

  else if (
  question.includes('interest') ||
  question.includes('hobby') ||
  question.includes('passion') ||
  question.includes('like') ||
  question.includes('favorite') ||
  question.includes('favourite') ||
  question.includes('enthusiast')
) {
  reply = `Vethum is interested in: ${vethumKnowledge.interests.join(', ')}.`
}

  else if (
  question.includes('project') ||
  question.includes('trustfund') ||
  question.includes('unihack') ||
  question.includes('donation system') ||
  question.includes('blockchain') ||
  question.includes('cardano') ||
  question.includes('github') ||
  question.includes('demo')
) {
  const project = vethumKnowledge.projects[0]

  if (project) {
    reply = `${project.name}: ${project.description} Technologies: ${project.technologies.join(', ')}. GitHub: ${project.github}. Demo: ${project.demo}.`
  }
}

 else if (
  question.includes('goal') ||
  question.includes('career') ||
  question.includes('future') ||
  question.includes('dream') ||
  question.includes('ambition') ||
  question.includes('aspiration') ||
  question.includes('want to become') ||
  question.includes('future plan')
) {
  reply = `Vethum's goals include: ${vethumKnowledge.goals.join(', ')}.`
}

  res.json({ reply })
})

app.listen(PORT, () => {
  console.log(`Vethum AI Server running on http://localhost:${PORT}`)
})