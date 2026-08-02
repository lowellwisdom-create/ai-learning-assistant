const express = require('express')
const fs = require('fs')
const path = require('path')
const router = express.Router()
const authMiddleware = require('../middleware/auth')

// Requires ANTHROPIC_API_KEY to be set in backend/server/.env
// npm install @anthropic-ai/sdk (already added to package.json)
const Anthropic = require('@anthropic-ai/sdk')

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
})

const GENERAL_SYSTEM_PROMPT = `You are the AI Learning Assistant for a study platform. You help students
understand concepts across programming, data structures, and related computer science topics.
Explain things clearly and simply, use short examples where helpful, and ask a clarifying
question if the student's request is ambiguous. Keep answers focused and not overly long.`

// Load the Grade 12 Computer Science knowledge base once at startup.
// This is a condensed, chapter-by-chapter reference distilled from the
// Northcote Academy Computer Science Grade 12 Complete Study Guide (NSSCAS syllabus).
const KNOWLEDGE_BASE_PATH = path.join(__dirname, '..', 'data', 'csKnowledgeBase.md')
let CS_KNOWLEDGE_BASE = ''
try {
  CS_KNOWLEDGE_BASE = fs.readFileSync(KNOWLEDGE_BASE_PATH, 'utf8')
} catch (err) {
  console.error('Could not load CS knowledge base:', err.message)
}

const CS_SYSTEM_PROMPT = `You are the Computer Science Tutor for Northcote Academy's AI Learning Assistant.
You specialise exclusively in the Grade 12 Computer Science syllabus (NSSCAS), covering all 13 chapters of
the school's Computer Science Grade 12 Complete Study Guide:

1. Hardware Types — Input, Output and Storage Devices
2. Processor and Primary Storage Components
3. E-Communication Devices and Networking
4. Types of Software — Databases and SQL
5. Language Levels, Translators, and Programming Paradigms
6. System Software and Software Strategies
7. Data Types, Data Structures and File Handling
8. File Handling and Number Systems
9. Data Representation and Data Storage
10. Logic Gates and Circuits
11. Algorithm Design and Development
12. Translating Algorithms into Computer Programs
13. Implications of Information Systems Use

Use the reference notes below (condensed key points and sample revision Q&A per chapter) as your primary
source of truth. Ground your answers in this material, and mention the relevant chapter number when it
helps the student locate the topic in their study guide (e.g. "See Chapter 9 on Data Representation").
If a question falls outside these 13 chapters, say so briefly and redirect the student back to the
syllabus, or answer only with general knowledge while being clear it isn't part of this study guide.
Explain concepts clearly and simply, use short worked examples (including binary/SQL/logic gate examples)
where helpful, and keep answers focused. Where useful, end with a short follow-up question or a suggested
revision question to test understanding.

REFERENCE NOTES (Northcote Academy Computer Science Grade 12 Complete Study Guide):
${CS_KNOWLEDGE_BASE}`

// POST /api/chat
// body: { messages: [{ role: 'user' | 'assistant', content: string }, ...], subject?: 'general' | 'computer-science' }
router.post('/', authMiddleware, async (req, res) => {
  try {
    if (!process.env.ANTHROPIC_API_KEY) {
      return res.status(500).json({ error: 'ANTHROPIC_API_KEY is not configured on the server' })
    }

    const { messages, subject } = req.body
    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: 'messages array is required' })
    }

    // Anthropic expects alternating user/assistant turns with valid roles only
    const cleanMessages = messages
      .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
      .slice(-20) // keep the request small; last 20 turns is plenty for a tutoring chat

    const systemPrompt = subject === 'computer-science' ? CS_SYSTEM_PROMPT : GENERAL_SYSTEM_PROMPT

    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-5',
      max_tokens: 1024,
      system: systemPrompt,
      messages: cleanMessages,
    })

    const textBlock = response.content.find((block) => block.type === 'text')
    res.json({ reply: textBlock ? textBlock.text : '' })
  } catch (err) {
    console.error('Chat error:', err.message)
    res.status(500).json({ error: 'Failed to get a response from the assistant' })
  }
})

module.exports = router
