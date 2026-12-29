import LazyImage from '@/components/LazyImage'
import { siteConfig } from '@/lib/config'
import SmartLink from '@/components/SmartLink'
import CONFIG from '../config'

/**
 * 归档列表：按月份分组，每条是「日期 · 标题 · 一句话摘要（有就显示）」
 */
const BlogPostArchive = ({ posts = [], archiveTitle, siteInfo }) => {
  if (!posts || posts.length === 0) {
    return <></>
  }

  const day = post => {
    const s = post.publishDay || post.lastEditedDay || ''
    const m = String(s).match(/(\d{4})-(\d{1,2})-(\d{1,2})/)
    return m ? `${String(m[2]).padStart(2, '0')}-${String(m[3]).padStart(2, '0')}` : s
  }

  const summaryOf = post => {
    if (!post.summary) return ''
    const s = String(post.summary).replace(/\s+/g, ' ').trim()
    return s.length > 4 ? s : ''
  }

  return (
    <div className=''>
      <div className='pb-3 pt-1 font-semibold text-sm text-gray-500 dark:text-gray-400' id={archiveTitle}>
        {archiveTitle}
      </div>
      <ul>
        {posts.map(post => {
          const sum = summaryOf(post)
          return (
            <li
              key={post.id}
              className='py-2.5 border-b last:border-b-0 border-dashed border-gray-200 dark:border-gray-700 group'>
              <div className='flex items-start gap-3'>
                <span className='shrink-0 w-11 pt-0.5 text-xs tabular-nums text-gray-400'>
                  {day(post)}
                </span>
                <div className='min-w-0 flex-1'>
                  <SmartLink
                    href={post?.href}
                    passHref
                    className='text-[15px] font-semibold leading-snug text-gray-800 dark:text-gray-100 group-hover:text-[var(--heo-color-primary)] dark:group-hover:text-[var(--heo-color-accent)] duration-200'>
                    {post.title}
                  </SmartLink>
                  {sum && (
                    <p className='mt-0.5 text-xs leading-relaxed text-gray-500 dark:text-gray-400 line-clamp-1'>
                      {sum.length > 60 ? sum.slice(0, 60) + '…' : sum}
                    </p>
                  )}
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default BlogPostArchive
