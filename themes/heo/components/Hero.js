// import Image from 'next/image'
import { siteConfig } from '@/lib/config'
import SmartLink from '@/components/SmartLink'
import { useRouter } from 'next/router'
import CONFIG from '../config'

const Hero = props => {
  const router = useRouter()
  const { allNavPages = [] } = props
  const title1 = siteConfig('HEO_HERO_TITLE_1', null, CONFIG)
  const title2 = siteConfig('HEO_HERO_TITLE_2', null, CONFIG)

  const handleRandom = () => {
    if (!allNavPages.length) {
      router.push('/archive')
      return
    }
    const randomPost = allNavPages[Math.floor(Math.random() * allNavPages.length)]
    router.push(`${siteConfig('SUB_PATH', '')}/${randomPost?.slug}`)
  }

  return (
    <div className='px-5 mb-5'>
      <div
        id='home-intro'
        className='max-w-[86rem] mx-auto rounded-xl bg-[var(--heo-color-card)] dark:bg-[var(--heo-color-card-dark)] border dark:border-gray-700 px-6 py-5 flex flex-col md:flex-row md:items-center md:justify-between gap-3'>
        <div>
          <div className='text-2xl font-extrabold dark:text-white'>
            {title1}
            {title2 ? <span className='text-[var(--heo-color-accent)]'>，{title2}</span> : null}
          </div>
          <div className='text-sm text-gray-500 dark:text-gray-300 mt-1'>
            {siteConfig('BIO')}
          </div>
        </div>
        <button
          onClick={handleRandom}
          className='shrink-0 self-start md:self-auto text-sm px-4 py-1.5 rounded-full border border-gray-300 dark:border-gray-600 hover:bg-[var(--heo-color-primary)] hover:text-white hover:border-[var(--heo-color-primary)] dark:hover:bg-[var(--heo-color-accent)] dark:hover:border-[var(--heo-color-accent)] transition-colors'>
          随便看看
        </button>
      </div>
    </div>
  )
}

export default Hero
