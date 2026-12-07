import { useState, type FormEvent } from 'react'
import SiteNav from '../components/SiteNav'
import { SiteCopyright } from '../components/SiteFooter'
import { DotBackground, PageTag, PrimaryButton } from '../components/ui'
import { Link, navigate } from '../lib/router'
import { tryUnlock } from '../lib/access'

export default function Password() {
  const [value, setValue] = useState('')
  const [error, setError] = useState(false)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (tryUnlock(value)) navigate('/portfolio')
    else setError(true)
  }

  return (
    <div className="flex w-full flex-col items-center justify-center">
      <DotBackground className="flex min-h-[calc(100vh-2.75rem)] w-full flex-col items-center section-shell">
        <div className="relative flex w-full flex-col items-center justify-center section-gap">
          <SiteNav />
          <div className="flex w-full hero-frame flex-col items-start justify-center gap-[0.875rem]">
            <PageTag>🔒 Password</PageTag>
            <form onSubmit={submit} className="hero-card hero-card--padded flex w-full flex-col items-center justify-center gap-6 overflow-clip rounded-panel border border-solid border-[#e5e5e5] bg-white shadow-[0_0.0625rem_0.1875rem_0_rgba(0,0,0,0.1),0_0.0625rem_0.125rem_-0.0625rem_rgba(0,0,0,0.1)]">
              <div className="flex w-full flex-col items-start gap-3 [word-break:break-word]">
                <p className="w-full font-['Montserrat:Regular'] text-[0.75rem] leading-[1rem] tracking-[0.1rem] text-[#646464] uppercase">Portfolio access</p>
                <p className="w-full font-['Hanken_Grotesk:SemiBold'] text-[1.625rem] leading-[normal] font-semibold text-[#16150f] md:text-[2rem] lg:text-[2.25rem]">Enter password</p>
                <p className="w-full font-['Hanken_Grotesk:Regular'] text-[1rem] leading-[1.5rem] font-normal text-[#646464]">Use the password that was shared with you.</p>
              </div>
              <div className="flex w-full flex-col items-start gap-4">
                <label htmlFor="pw" className="w-full font-['Hanken_Grotesk:Bold'] text-[1rem] leading-[normal] font-bold text-[#2a2a28]">
                  Password
                </label>
                <input
                  id="pw"
                  type="password"
                  value={value}
                  onChange={(e) => {
                    setValue(e.target.value)
                    setError(false)
                  }}
                  placeholder="Enter password"
                  aria-invalid={error}
                  className="site-field w-full bg-white p-4 text-[1rem] placeholder:text-[#646464]"
                  style={error ? { animation: 'shake 0.4s' } : undefined}
                />
                {error && <p className="font-['Hanken_Grotesk:Regular'] text-[0.875rem] text-red-500">That password isn't right. Please try again.</p>}
              </div>
              <PrimaryButton type="submit" className="max-w-[15.625rem] w-full">
                View Portfolio
              </PrimaryButton>
              <p className="w-full text-center font-['Hanken_Grotesk:Regular'] text-[1rem] leading-[1.25rem] text-[#757575]">
                Need access?{' '}
                <Link to="/contact" className="font-['Hanken_Grotesk:SemiBold'] font-semibold text-black underline [text-underline-position:from-font]">
                  Request the password
                </Link>
              </p>
            </form>
          </div>
        </div>
      </DotBackground>
      <SiteCopyright />
    </div>
  )
}
