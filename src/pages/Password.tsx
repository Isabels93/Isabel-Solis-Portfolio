import { useState, type FormEvent } from 'react'
import SiteNav from '../components/SiteNav'
import { SiteCopyright } from '../components/SiteFooter'
import { DotBackground, PageTag } from '../components/ui'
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
      <DotBackground className="flex min-h-[calc(100vh-44px)] w-full flex-col items-center p-5 md:p-10 lg:px-[40px] lg:py-[80px]">
        <div className="relative flex w-full flex-col items-center justify-center gap-[60px]">
          <SiteNav />
          <div className="flex w-full max-w-[1000px] flex-col items-start justify-center gap-[14px]">
            <PageTag>🔒 Password</PageTag>
            <form onSubmit={submit} className="flex w-full max-w-[800px] flex-col items-center justify-center gap-6 overflow-clip self-center rounded-[18px] border border-solid border-[#e5e5e5] bg-white p-6 shadow-[0_1px_3px_0_rgba(0,0,0,0.1),0_1px_2px_-1px_rgba(0,0,0,0.1)] md:p-10 lg:p-[60px]">
              <div className="flex w-full flex-col items-start gap-3 [word-break:break-word]">
                <p className="w-full font-['Montserrat:Regular'] text-[12px] leading-[16px] tracking-[1.6px] text-[#646464] uppercase">Portfolio access</p>
                <p className="w-full font-['Hanken_Grotesk:SemiBold'] text-[26px] leading-[normal] font-semibold text-[#16150f] md:text-[32px] lg:text-[36px]">Enter password</p>
                <p className="w-full font-['Hanken_Grotesk:Regular'] text-[16px] leading-[24px] font-normal text-[#646464]">Use the password that was shared with you.</p>
              </div>
              <div className="flex w-full flex-col items-start gap-4">
                <label htmlFor="pw" className="w-full font-['Hanken_Grotesk:Bold'] text-[16px] leading-[normal] font-bold text-[#2a2a28]">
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
                  className={`w-full rounded-[12px] border border-solid bg-white p-4 font-['Hanken_Grotesk:Regular'] text-[16px] leading-[normal] outline-none transition-colors placeholder:text-[#646464] focus:border-[#4a3aff] ${error ? 'border-red-400' : 'border-[#c4c4c4]'}`}
                  style={error ? { animation: 'shake 0.4s' } : undefined}
                />
                {error && <p className="font-['Hanken_Grotesk:Regular'] text-[14px] text-red-500">That password isn't right. Please try again.</p>}
              </div>
              <button type="submit" className="flex w-full max-w-[250px] items-center justify-center rounded-[100px] bg-[#4a3aff] p-[14px] font-['Hanken_Grotesk:SemiBold'] text-[16px] leading-[normal] font-semibold whitespace-nowrap text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(74,58,255,0.35)] active:scale-95">
                View Portfolio
              </button>
              <p className="w-full text-center font-['Hanken_Grotesk:Regular'] text-[16px] leading-[20px] text-[#757575]">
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
