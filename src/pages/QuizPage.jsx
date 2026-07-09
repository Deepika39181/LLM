import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import Loader from '../components/Loader'
import EmptyState from '../components/EmptyState'
import {
  getCourseQuizzes,
  submitQuiz,
  getMyQuizAttempt,
} from '../services/quizService'

export default function QuizPage() {
  const { courseId } = useParams()
  const [quizzes, setQuizzes] = useState([])
  const [loading, setLoading] = useState(true)
  const [answers, setAnswers] = useState({})
  const [attempt, setAttempt] = useState(null)

  useEffect(() => {
    const loadQuiz = async () => {
      try {
        const data = await getCourseQuizzes(courseId)
        setQuizzes(data || [])

        if (data?.[0]?._id) {
          const oldAttempt = await getMyQuizAttempt(data[0]._id)
          setAttempt(oldAttempt)
        }
      } finally {
        setLoading(false)
      }
    }

    loadQuiz()
  }, [courseId])

  const handleSubmit = async () => {
    const quiz = quizzes[0]

    const answerArray = quiz.questions.map((q, index) => {
      const key = `${quiz._id}-${index}`
      return answers[key] || ''
    })

    const result = await submitQuiz({
      quizId: quiz._id,
      answers: answerArray,
    })

    setAttempt(result)
  }

  if (loading) return <Loader label="Loading quiz..." />

  if (quizzes.length === 0) {
    return (
      <EmptyState
        title="No Quiz Found"
        description="This course has no quiz yet."
      />
    )
  }

  const quiz = quizzes[0]

  return (
    <section className="space-y-6">
      <div className="rounded-[32px] bg-white/80 p-6 shadow-soft dark:bg-slate-950/70">
        <h1 className="text-3xl font-semibold text-slate-950 dark:text-white">
          Course Quiz / Assessment
        </h1>
      </div>

      {attempt ? (
        <div className="rounded-[32px] bg-white/80 p-6 shadow-soft dark:bg-slate-950/70">
          <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">
            Quiz Already Attempted
          </h2>

          <p className="mt-4 text-lg font-semibold text-emerald-600">
            Your Score: {attempt.score} / {attempt.totalQuestions}
          </p>
        </div>
      ) : (
        <>
          <div className="rounded-[32px] bg-white/80 p-6 shadow-soft dark:bg-slate-950/70">
            <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">
              {quiz.title}
            </h2>

            <div className="mt-6 space-y-6">
              {quiz.questions.map((q, index) => {
                const key = `${quiz._id}-${index}`

                return (
                  <div key={key} className="rounded-3xl border p-5 dark:border-white/10">
                    <p className="font-semibold text-slate-950 dark:text-white">
                      {index + 1}. {q.question}
                    </p>

                    <div className="mt-4 grid gap-3">
                      {q.options.map((option) => (
                        <label
                          key={option}
                          className="flex cursor-pointer items-center gap-3 rounded-2xl border p-3 dark:border-white/10"
                        >
                          <input
                            type="radio"
                            name={key}
                            value={option}
                            onChange={() =>
                              setAnswers((prev) => ({
                                ...prev,
                                [key]: option,
                              }))
                            }
                          />
                          <span className="text-slate-700 dark:text-slate-200">
                            {option}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <button
            onClick={handleSubmit}
            className="rounded-2xl bg-brand-gradient px-6 py-3 font-semibold text-white"
          >
            Submit Quiz
          </button>
        </>
      )}
    </section>
  )
}