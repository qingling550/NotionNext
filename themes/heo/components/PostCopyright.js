import { resolveArticleCopyrightText } from '@/lib/utils/articleCopyright'
import { siteConfig } from '@/lib/config'
import { useGlobal } from '@/lib/global'
import SmartLink from '@/components/SmartLink'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import CONFIG from '../config'

/**
 * 文章末尾那行小字：作者 / 原文链接 / 许可说明
 * 去掉模板里那段「版权所有」式的长声明，改成一句人话
 */
export default function PostCopyright({ post }) {
  const router = useRouter()
  const [path, setPath] = useState(siteConfig('LINK') + router.asPath)
  useEffect(() => {
    setPath(window.location.href)
  }, [])

  const { locale } = useGlobal()
  const copyrightText = resolveArticleCopyrightText({
    post,
    locale,
    mode: siteConfig('HEO_ARTICLE_COPYRIGHT', null, CONFIG)
  })

  if (!copyrightText) {
    return <></>
  }

  return (
    <section className='dark:text-gray-300 mt-6 mx-1 '>
      <div className='overflow-x-auto whitespace-nowrap text-xs dark:bg-gray-900 bg-gray-50 p-4 leading-7 border-l-2 border-[var(--heo-color-border)] text-gray-500'>
        <span className='mr-2'>
          <SmartLink href='/about' className='hover:underline'>
            老郑
          </SmartLink>
          写于深圳
        </span>
        <span className='mx-2 text-gray-300'>·</span>
        <a className='whitespace-normal break-words hover:underline' href={path}>
          {path}
        </a>
        <span className='mx-2 text-gray-300'>·</span>
        <span>转载前先问一句</span>
      </div>
    </section>
  )
}
