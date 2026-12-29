import { InfoCard } from './InfoCard'
import LatestPostsGroupMini from './LatestPostsGroupMini'
import TagGroups from './TagGroups'
import { AnalyticsCard } from './AnalyticsCard'
import Card from './Card'
import Catalog from './Catalog'
import dynamic from 'next/dynamic'

const FaceBookPage = dynamic(
  () => {
    let facebook = <></>
    try {
      facebook = import('@/components/FacebookPage')
    } catch (err) {
      console.error(err)
    }
    return facebook
  },
  { ssr: false }
)

/**
 * 右侧栏：作者卡 + 最新更新（纯文字）+ 目录 + 标签 + 统计
 * 去掉交流群卡片、Live2D、封面缩略图等模板感较重的零件
 */
export default function SideRight(props) {
  const { post, lock, tagOptions, currentTag } = props
  const sortedTags = tagOptions?.slice(0, 60) || []

  return (
    <div id='sideRight' className='hidden xl:block w-72 space-y-4 h-full'>
      <InfoCard {...props} className='w-72 wow fadeInUp' />

      <div className='sticky top-20 space-y-4'>
        {/* 文章页目录 */}
        {!lock && post && post.toc && post.toc.length > 0 && (
          <Card className='bg-[var(--heo-color-card)] dark:bg-[var(--heo-color-card-dark)] wow fadeInUp'>
            <Catalog toc={post.toc} />
          </Card>
        )}

        {/* 关于入口 */}
        <Card className='bg-[var(--heo-color-card)] dark:bg-[var(--heo-color-card-dark)]'>
          <a href='/about' className='block text-sm'>
            <div className='font-bold text-base mb-1 dark:text-gray-100'>关于老郑</div>
            <div className='text-gray-500 dark:text-gray-300 leading-relaxed'>
              干了十五年外贸，工厂跟单出身，现在自己开公司。写点这些年踩过的坑。
            </div>
          </a>
        </Card>

        {/* 最新更新 */}
        <Card className='bg-[var(--heo-color-card)] dark:bg-[var(--heo-color-card-dark)]'>
          <LatestPostsGroupMini {...props} />
        </Card>

        <FaceBookPage />

        {/* 标签 + 统计 */}
        <Card className='bg-[var(--heo-color-card)] dark:bg-[var(--heo-color-card-dark)] dark:text-white'>
          {sortedTags.length > 0 && (
            <>
              <TagGroups tags={sortedTags} currentTag={currentTag} />
              <hr className='mx-1 flex border-dashed relative my-4' />
            </>
          )}
          <AnalyticsCard {...props} />
        </Card>
      </div>
    </div>
  )
}
