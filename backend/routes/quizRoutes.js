const express = require('express')
const quizController = require('../controllers/quizController')
const authMiddleware = require('../middleware/authMiddleware')
const roleMiddleware = require('../middleware/roleMiddleware')

const router = express.Router()

// Create Quiz (Only Instructor/Admin)
router.post(
  '/',
  authMiddleware,
  roleMiddleware('admin', 'instructor'),
  quizController.createQuiz,
)

// Get Quiz by Course (Logged-in Users)
router.get(
  '/course/:courseId',
  authMiddleware,
  quizController.getCourseQuizzes,
)

// Submit Quiz (Student)
router.post(
  '/submit',
  authMiddleware,
  quizController.submitQuiz,
)

// Get Logged-in Student Attempt
router.get(
  '/attempt/:quizId',
  authMiddleware,
  quizController.getMyQuizAttempt,
)

module.exports = router