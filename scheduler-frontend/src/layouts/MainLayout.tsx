import { Link } from "react-router-dom"

const MainLayout = ({ children }: any) => {

  return (

    <div className="min-h-screen bg-gray-900 text-white">

      <header className="bg-gray-800 p-4 flex justify-between">

        <Link to="/" className="text-xl font-bold">
          Scheduler
        </Link>

        <Link
          to="/create"
          className="bg-blue-600 px-4 py-2 rounded"
        >
          New Appointment
        </Link>

      </header>

      <main className="max-w-5xl mx-auto p-6">

        {children}

      </main>

    </div>

  )
}

export default MainLayout