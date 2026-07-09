const Quiz = require('../models/Quiz')
const QuizAttempt = require('../models/QuizAttempt')

const submitQuiz = async (req, res, next) => {
  try {
    const { quizId, answers } = req.body
    const studentId = req.user.id

    const existingAttempt = await QuizAttempt.findOne({ quizId, studentId })

    if (existingAttempt) {
      return res.status(400).json({
        success: false,
        message: 'You have already attempted this quiz',
        data: existingAttempt,
      })
    }

    const quiz = await Quiz.findById(quizId)

    if (!quiz) {
      return res.status(404).json({
        success: false,
        message: 'Quiz not found',
      })
    }

    let score = 0

    const checkedAnswers = quiz.questions.map((q, index) => {
      const selectedAnswer = answers[index]

      const isCorrect = selectedAnswer === q.correctAnswer

      if (isCorrect) score++

      return {
        question: q.question,
        selectedAnswer,
        correctAnswer: q.correctAnswer,
        isCorrect,
      }
    })

    const attempt = await QuizAttempt.create({
      quizId,
      courseId: quiz.courseId,
      studentId,
      answers: checkedAnswers,
      score,
      totalQuestions: quiz.questions.length,
    })

    res.status(201).json({
      success: true,
      message: 'Quiz submitted successfully',
      data: attempt,
    })
  } catch (error) {
    next(error)
  }
}

const getMyQuizAttempt = async (req, res, next) => {
  try {
    const studentId = req.user.id
    const { quizId } = req.params

    const attempt = await QuizAttempt.findOne({ quizId, studentId })

    res.json({
      success: true,
      data: attempt,
    })
  } catch (error) {
    next(error)
  }
}

const createQuiz = async (req, res, next) => {
  try {
    const { courseId, title, questions } = req.body

    if (!courseId || !title || !questions?.length) {
      return res.status(400).json({
        success: false,
        message: 'Course, title and questions are required',
        data: null,
      })
    }

    const quiz = await Quiz.create({ courseId, title, questions })

    res.status(201).json({
      success: true,
      message: 'Quiz created successfully',
      data: quiz,
    })
  } catch (error) {
    next(error)
  }
}

const getCourseQuizzes = async (req, res, next) => {
  try {
    const quizzes = await Quiz.find({ courseId: req.params.courseId }).sort({
      createdAt: -1,
    })

    res.json({
      success: true,
      message: 'Quizzes fetched successfully',
      data: quizzes,
    })
  } catch (error) {
    next(error)
  }
}

module.exports = {
  createQuiz,
  getCourseQuizzes,
  submitQuiz,
  getMyQuizAttempt,
}