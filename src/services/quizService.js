import api from '../api/axios'

export const getCourseQuizzes = async (courseId) => {
  const response = await api.get(`/quizzes/course/${courseId}`)
  return response.data.data
}

export const createQuiz = async (quizData) => {
  const response = await api.post('/quizzes', quizData)
  return response.data.data
}

export const submitQuiz = async (quizData) => {
  const response = await api.post('/quizzes/submit', quizData)
  return response.data.data
}

export const getMyQuizAttempt = async (quizId) => {
  const response = await api.get(`/quizzes/attempt/${quizId}`)
  return response.data.data
}