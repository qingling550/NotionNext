import BLOG from '@/blog.config'
import { siteConfig } from '@/lib/config'
import { fetchGlobalAllData } from '@/lib/db/SiteDataApi'
import SmartLink from '@/components/SmartLink'
import { DynamicLayout } from '@/themes/theme'

/**
 * 关于老郑：静态页，不依赖 Notion 里的 about 条目
 */
const AboutContent = () => (
  <div id='about-page' className='px-5 md:px-0'>
    <div className='max-w-3xl mx-auto bg-[var(--heo-color-card)] dark:bg-[var(--heo-color-card-dark)] border dark:border-gray-700 rounded-xl p-8 leading-8 text-gray-800 dark:text-gray-200'>
      <h1 className='text-3xl font-extrabold mb-6 dark:text-white'>关于老郑</h1>
      <p className='mb-4'>
        我叫老郑，在深圳。二〇一〇年进的这行，第一份工作是在东莞一家五金厂跟单，白天对着排单表，晚上陪工厂老板喝酒谈价格。
      </p>
      <p className='mb-4'>
        二〇一五年出来自己做贸易，十来个人的小公司，业务、跟单、QC 各有人管。客户七八成是这几年在 LinkedIn 上一封一封邮件聊出来的。
      </p>
      <p className='mb-4'>
        这个站不卖课，不培训，不带货。就是一些踩过的坑、见过的人、算过的账，想起来就写。写得慢，但都是真的。
      </p>
      <p className='mt-8 text-sm text-gray-500'>
        文章目录在 <SmartLink href='/archive' className='underline'>归档</SmartLink>，有问题可以在文章底下留言。
      </p>
    </div>
  </div>
)

const About = props => {
  const theme = siteConfig('THEME', BLOG.THEME, props.NOTION_CONFIG)
  return <DynamicLayout theme={theme} layoutName='LayoutBase' {...props}><AboutContent /></DynamicLayout>
}

export async function getStaticProps({ locale }) {
  const props = await fetchGlobalAllData({ from: 'about-page', locale })
  delete props.allPages
  return {
    props,
    revalidate: process.env.EXPORT
      ? undefined
      : siteConfig('NEXT_REVALIDATE_SECOND', BLOG.NEXT_REVALIDATE_SECOND, props.NOTION_CONFIG)
  }
}

export default About
