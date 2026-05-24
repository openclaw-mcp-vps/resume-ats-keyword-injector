export default function Home() {
  const faqs = [
    {
      q: 'How does the keyword injection work?',
      a: 'Our AI compares your resume against the job description, identifies missing high-value ATS keywords, and pinpoints the exact section and sentence where each keyword fits naturally — no stuffing, no red flags.'
    },
    {
      q: 'Will recruiters know I used this tool?',
      a: 'No. Suggestions are context-aware and written to blend seamlessly with your existing language. The result reads like you wrote it yourself.'
    },
    {
      q: 'What file formats are supported?',
      a: 'PDF and DOCX for resumes, and plain text or PDF for job descriptions. We extract and analyze the full text automatically.'
    }
  ]

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest font-semibold">
          ATS Keyword Injector
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-5">
          Auto-inject missing ATS keywords<br />
          <span className="text-[#58a6ff]">into your resume</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Paste a job description, upload your resume, and get AI-powered keyword placement suggestions that pass ATS filters — without stuffing or sounding robotic.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="inline-block px-8 py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-bold text-base hover:bg-[#79b8ff] transition-colors"
          >
            Start for $9 / mo
          </a>
          <a
            href="#how-it-works"
            className="inline-block px-8 py-3 rounded-lg border border-[#30363d] text-[#c9d1d9] font-medium text-base hover:border-[#58a6ff] hover:text-[#58a6ff] transition-colors"
          >
            See how it works
          </a>
        </div>
        <p className="mt-4 text-xs text-[#6e7681]">No credit card required to try · Cancel anytime</p>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="max-w-3xl mx-auto px-6 pb-20">
        <h2 className="text-center text-2xl font-bold text-white mb-10">Three steps to a higher match score</h2>
        <div className="grid sm:grid-cols-3 gap-6">
          {[
            { step: '01', title: 'Upload your resume', desc: 'PDF or DOCX. We parse every section automatically.' },
            { step: '02', title: 'Paste the job description', desc: 'We extract every keyword the ATS is likely scanning for.' },
            { step: '03', title: 'Get placement suggestions', desc: 'See exactly where to add each keyword for maximum impact.' }
          ].map(({ step, title, desc }) => (
            <div key={step} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <div className="text-3xl font-black text-[#58a6ff] mb-3">{step}</div>
              <h3 className="font-semibold text-white mb-2">{title}</h3>
              <p className="text-sm text-[#8b949e]">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <h2 className="text-center text-2xl font-bold text-white mb-8">Simple pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center">
          <div className="text-4xl font-extrabold text-white mb-1">$9<span className="text-lg font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to beat ATS filters</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited resume analyses',
              'AI keyword placement suggestions',
              'PDF & DOCX support',
              'Match score before & after',
              'Analysis history saved',
              'Priority email support'
            ].map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block w-full py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-bold text-base hover:bg-[#79b8ff] transition-colors"
          >
            Get started — $9/mo
          </a>
          <p className="mt-3 text-xs text-[#6e7681]">Billed monthly · Cancel anytime</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-center text-2xl font-bold text-white mb-8">Frequently asked questions</h2>
        <div className="space-y-4">
          {faqs.map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="font-semibold text-white mb-2">{q}</h3>
              <p className="text-sm text-[#8b949e]">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-xs text-[#6e7681]">
        © {new Date().getFullYear()} ATS Keyword Injector · Built for job seekers
      </footer>
    </main>
  )
}
