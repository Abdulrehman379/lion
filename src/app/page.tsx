"use client"
import React, { useState } from "react"

const Page: React.FC = () => {
  const [page, setPage] = useState<"home" | "about" | "contact">("home")

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-gray-100 font-sans flex flex-col">
      {/* Navbar */}
      <header className="bg-gray-800 shadow-md fixed top-0 w-full z-10">
        <nav className="flex justify-center gap-8 p-4 font-semibold text-lg">
          <button onClick={() => setPage("home")} className={`${page==="home" ? "text-cyan-400 border-b-2 border-cyan-400" : "text-gray-400"} hover:text-cyan-300`}>Home</button>
          <button onClick={() => setPage("about")} className={`${page==="about" ? "text-cyan-400 border-b-2 border-cyan-400" : "text-gray-400"} hover:text-cyan-300`}>About</button>
          <button onClick={() => setPage("contact")} className={`${page==="contact" ? "text-cyan-400 border-b-2 border-cyan-400" : "text-gray-400"} hover:text-cyan-300`}>Contact</button>
        </nav>
      </header>

      <main className="pt-28 px-6 flex-1">
        {/* Home */}
        {page==="home" && (
          <section className="max-w-5xl mx-auto text-center space-y-8">
            <h1 className="text-5xl font-extrabold text-cyan-400">Abdul Rehman’s Portfolio</h1>
            <p className="text-lg text-gray-300 leading-relaxed">
              Ye ek dark elegant theme hai jo futuristic aur modern look deti hai. 
              Har page me detail aur style ka khayal rakha gaya hai.
            </p>

            <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80" alt="Dark workspace" className="mx-auto rounded-2xl shadow-2xl w-128 max-w-3xl"/>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
              <div className="p-6 bg-gray-800 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold text-cyan-400 mb-2">⚡ Fast</h3>
                <p className="text-gray-300">Dark theme websites fast aur attractive hoti hain.</p>
              </div>
              <div className="p-6 bg-gray-800 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold text-cyan-400 mb-2">🎨 Stylish</h3>
                <p className="text-gray-300">Minimal aur neon design professional lagta hai.</p>
              </div>
              <div className="p-6 bg-gray-800 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold text-cyan-400 mb-2">💻 Modern</h3>
                <p className="text-gray-300">Tech vibes ke sath futuristic feel aati hai.</p>
              </div>
            </div>
          </section>
        )}

        {/* About */}
        {page==="about" && (
          <section className="max-w-5xl mx-auto text-center space-y-8">
            <h2 className="text-4xl font-bold text-cyan-400">About Abdul Rehman</h2>
            <p className="text-lg text-gray-300">
              Main ek professional web developer hoon jo dark aur elegant websites design karta hoon.
            </p>
            <img src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1000&q=80" alt="Contact dark" className="rounded-lg shadow-lg w-128 mx-auto"/>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
              <div className="bg-gray-800 p-6 rounded-lg shadow-md">
                <h3 className="text-2xl font-semibold text-cyan-400 mb-3">Skills</h3>
                <ul className="list-disc text-left pl-5 space-y-2 text-gray-300">
                  <li>Dark UI Design</li>
                  <li>Next.js Development</li>
                  <li>TypeScript & TailwindCSS</li>
                </ul>
              </div>
              <div className="bg-gray-800 p-6 rounded-lg shadow-md">
                <h3 className="text-2xl font-semibold text-cyan-400 mb-3">Experience</h3>
                <p className="text-gray-300">5+ years ka experience modern websites banane ka.</p>
              </div>
            </div>
          </section>
        )}

        {/* Contact */}
        {page==="contact" && (
          <section className="max-w-5xl mx-auto text-center space-y-8">
            <h2 className="text-4xl font-bold text-cyan-400">Contact</h2>
            <p className="text-gray-300">Mujhse rabta karnay k liye neeche details use karein.</p>
            <div className="space-y-3 text-lg">
              <a href="mailto:abdulrehmanbhatti976@gmail.com" className="block text-cyan-400 hover:underline">📧 abdulrehmanbhatti976@gmail.com</a>
              <a href="tel:+923458229007" className="block text-cyan-400 hover:underline">📞 345 8229007</a>
            </div>
            <form className="bg-blue-300 p-6 rounded-lg shadow-md max-w-xl mx-auto space-y-4 mt-6">
              <input type="text" placeholder="Your Name" className="text-black w-full border rounded-lg p-3"/>
              <input type="email" placeholder="Your Email" className="text-black w-full border rounded-lg p-3"/>
              <textarea placeholder="Your Message" className="text-black w-full border rounded-lg p-3 h-28"/>
              <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">Send Message</button>
            </form>
          </section>
        )}
      </main>
    </div>
  )
}

export default Page
