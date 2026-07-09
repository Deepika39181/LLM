import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { createQuiz } from '../services/quizService'

export default function CreateQuiz() {
  const { courseId } = useParams()
  const navigate = useNavigate()

  const [title, setTitle] = useState('')
  const [questions, setQuestions] = useState([
    { question: '', options: ['', '', '', ''], correctAnswer: '' },
  ])

  const updateQuestion = (index, field, value) => {
    const updated = [...questions]
    updated[index][field] = value
    setQuestions(updated)
  }

  const updateOption = (qIndex, oIndex, value) => {
    const updated = [...questions]
    updated[qIndex].options[oIndex] = value
    setQuestions(updated)
  }

  const addQuestion = () => {
    setQuestions([
      ...questions,
      { question: '', options: ['', '', '', ''], correctAnswer: '' },
    ])
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    await createQuiz({
      courseId,
      title,
      questions,
    })

    alert('Quiz added successfully')
    navigate(`/courses/${courseId}`)
  }

  return (
    <section className="rounded-[32px] bg-white/80 p-6 shadow-soft dark:bg-slate-950/70">
      <h1 className="text-3xl font-semibold text-slate-950 dark:text-white">
        Add Quiz / Assessment
      </h1>

      <form onSubmit={handleSubmit} className="mt-6 space-y-6">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Quiz Title"
          required
          className="w-full rounded-2xl border px-4 py-3 dark:bg-slate-900 dark:text-white"
        />

        {questions.map((q, qIndex) => (
          <div key={qIndex} className="rounded-3xl border p-5 dark:border-white/10">
            <input
              value={q.question}
              onChange={(e) => updateQuestion(qIndex, 'question', e.target.value)}
              placeholder={`Question ${qIndex + 1}`}
              required
              className="w-full rounded-2xl border px-4 py-3 dark:bg-slate-900 dark:text-white"
            />

            <div className="mt-4 grid gap-3">
              {q.options.map((option, oIndex) => (
                <input
                  key={oIndex}
                  value={option}
                  onChange={(e) => updateOption(qIndex, oIndex, e.target.value)}
                  placeholder={`Option ${oIndex + 1}`}
                  required
                  className="rounded-2xl border px-4 py-3 dark:bg-slate-900 dark:text-white"
                />
              ))}
            </div>

            <input
              value={q.correctAnswer}
              onChange={(e) =>
                updateQuestion(qIndex, 'correctAnswer', e.target.value)
              }
              placeholder="Correct Answer"
              required
              className="mt-4 w-full rounded-2xl border px-4 py-3 dark:bg-slate-900 dark:text-white"
            />
          </div>
        ))}

        <button
          type="button"
          onClick={addQuestion}
          className="rounded-2xl border px-5 py-3 font-semibold"
        >
          + Add Question
        </button>

        <button
          type="submit"
          className="w-full rounded-2xl bg-brand-gradient px-5 py-3 font-semibold text-white"
        >
          Save Quiz
        </button>
      </form>
    </section>
  )
}