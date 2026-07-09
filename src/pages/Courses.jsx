import { useEffect, useMemo, useState } from 'react'
import CourseCard from '../components/CourseCard'
import EmptyState from '../components/EmptyState'
import Loader from '../components/Loader'
import { getCourses } from '../services/courseService'
import { getErrorMessage } from '../utils/formatters'

export default function Courses() {
  const [courses, setCourses] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setIsLoading(true)
        setError('')
        const data = await getCourses()
        setCourses(data)
      } catch (fetchError) {
        setError(getErrorMessage(fetchError, 'Unable to load courses'))
      } finally {
        setIsLoading(false)
      }
    }

    fetchCourses()
  }, [])

  const filteredCourses = useMemo(() => {
    const search = searchTerm.toLowerCase().trim()

    if (!search) return courses

    return courses.filter((course) => {
      const title = course?.title || ''
      const description = course?.description || ''
      const category = course?.category || ''
      const price = String(course?.price || '')
      const instructor = course?.instructor?.name || ''

      return (
        title.toLowerCase().includes(search) ||
        description.toLowerCase().includes(search) ||
        category.toLowerCase().includes(search) ||
        price.includes(search) ||
        instructor.toLowerCase().includes(search)
      )
    })
  }, [courses, searchTerm])

  return (
    <section className="space-y-8">
      <div className="rounded-[32px] border border-white/20 bg-white/75 p-6 shadow-soft backdrop-blur dark:border-white/10 dark:bg-slate-950/70 lg:p-10">
        <span className="inline-flex rounded-full bg-brand-blue/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-brand-blue dark:bg-brand-blue/20 dark:text-blue-200">
          EXPLORE COURSES
        </span>

        <h1 className="mt-5 text-4xl font-semibold text-slate-950 dark:text-white sm:text-5xl">
          Discover Courses to Build Your Skills
        </h1>

        <p className="mt-4 max-w-3xl text-base leading-8 text-slate-600 dark:text-slate-300">
          Explore our collection of online courses, learn from experienced instructors, monitor your progress, and achieve your learning goals.
        </p>

        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search courses..."
          className="mt-6 w-full rounded-2xl border border-slate-200 bg-white px-5 py-4 text-base text-slate-900 outline-none transition focus:border-brand-purple focus:ring-4 focus:ring-brand-purple/20 dark:border-white/10 dark:bg-slate-900 dark:text-white"
        />
      </div>

      {isLoading && <Loader label="Loading courses..." />}

      {!isLoading && error && (
        <div className="rounded-3xl border border-rose-200 bg-rose-50 px-5 py-4 text-sm text-rose-600">
          {error}
        </div>
      )}

      {!isLoading && !error && courses.length === 0 && (
        <EmptyState
          title="No courses found"
          description="Connect your backend and add courses to see them here."
        />
      )}

      {!isLoading && !error && courses.length > 0 && filteredCourses.length === 0 && (
        <EmptyState
          title="No matching courses"
          description="Try another keyword like title, category, instructor or price."
        />
      )}

      {!isLoading && !error && filteredCourses.length > 0 && (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredCourses.map((course) => (
            <CourseCard key={course?._id || course?.id} course={course} />
          ))}
        </div>
      )}
    </section>
  )
}