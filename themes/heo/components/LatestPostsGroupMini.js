import { siteConfig } from '@/lib/config'
import { useGlobal } from '@/lib/global'
import SmartLink from '@/components/SmartLink'
import { useRouter } from 'next/router'

export default function LatestPostsGroupMini({ latestPosts }) {
  const currentPath = useRouter().asPath
  const { locale } = useGlobal()
  const SUB_PATH = siteConfig('SUB_PATH', '')
  const list = (latestPosts || []).slice(0, 6)

  if (!list.length) {
    return null
  }

  return (
    <>
      <div className='mb-2 flex items-center justify-between text-sm font-semibold dark:text-gray-200'>
        <span>{locale.COMMON.LATEST_POSTS}</span>
        <SmartLink href='/archive' className='text-xs font-normal text-gray-400 hover:underline'>
          全部 →
        </SmartLink>
      </div>
      {list.map(post => {
        const selected = currentPath === `${SUB_PATH}/${post.slug}`
        return (
          <SmartLink
            key={post.id}
            title={post.title}
            href={post?.href}
            passHref
            className={'block my-2.5 group'}>
            <div
              className={
                (selected ? 'text-[var(--heo-color-primary)]' : 'text-gray-700 dark:text-gray-300') +
                ' text-sm leading-snug line-clamp-2 group-hover:text-[var(--heo-color-primary)] dark:group-hover:text-[var(--heo-color-accent)] transition-colors'
              }>
              {post.title}
            </div>
            <div className='text-xs text-gray-400 mt-0.5'>
              {post.publishDay || post.lastEditedDay}
            </div>
          </SmartLink>
        )
      })}
    </>
  )
}
