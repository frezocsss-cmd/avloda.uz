import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import { Stories, StoryDetail, Ideas, IdeaDetail } from './pages/Content.jsx'
import { Mentors, Tech, About, Legal, NotFound } from './pages/Learn.jsx'
import Ai from './pages/Ai.jsx'
import { Login, Register, Profile, Dashboard, Create } from './pages/Account.jsx'
import Lessons from './pages/Lessons.jsx'
import Modules from './pages/Modules.jsx'

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/stories" element={<Stories />} />
        <Route path="/stories/:id" element={<StoryDetail />} />
        <Route path="/ideas" element={<Ideas />} />
        <Route path="/ideas/:id" element={<IdeaDetail />} />
        <Route path="/mentors" element={<Mentors />} />
        <Route path="/tech" element={<Tech />} />
        <Route path="/ai" element={<Ai />} />
        <Route path="/lessons" element={<Lessons />} />
        <Route path="/modules" element={<Modules />} />
        <Route path="/profile/:id" element={<Profile />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/create" element={<Create />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/privacy" element={<Legal kind="privacy" />} />
        <Route path="/terms" element={<Legal kind="terms" />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  )
}
