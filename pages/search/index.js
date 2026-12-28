import BLOG from '@/blog.config'
import { siteConfig } from '@/lib/config'
import { fetchGlobalAllData } from '@/lib/db/SiteDataApi'
import { DynamicLayout } from '@/themes/theme'
import { useEffect, useState } from 'react'

/**
 * 搜索页（纯前端过滤，兼容静态导出）
 * 读取 location.search 的 ?s= 关键词，在浏览器里过滤文章标题/摘要/分类
 */
const Search = props => {
  const { posts } = props
  const [keyword, setKeyword] = useState('')

  useEffect(() => {
    const read = () => {
      const params = new URLSearchParams(window.location.search)
      setKeyword((params.get('s') || '').trim())
    }
    read()
    window.addEventListener('popstate', read)
    return () => window.removeEventListener('popstate', read)
  }, [])

  let filteredPosts = []
  if (keyword) {
    const kw = keyword.toLowerCase()
    filteredPosts = (posts || []).filter(post => {
      const tagContent = post?.tags ? post.tags.join(' ') : ''
      const categoryContent = post?.category ? [].concat(post.category).join(' ') : ''
      const searchContent = post.title + post.summary + tagContent + categoryContent
      return searchContent.toLowerCase().includes(kw)
    })
  }

  const nextProps = {
    ...props,
    posts: filteredPosts,
    postCount: filteredPosts.length,
    keyword
  }

  const theme = siteConfig('THEME', BLOG.THEME, nextProps.NOTION_CONFIG)
  return <DynamicLayout theme={theme} layoutName='LayoutSearch' {...nextProps} />
}

/**
 * 浏览器前端搜索
 */
export async function getStaticProps({ locale }) {
  const props = await fetchGlobalAllData({
    from: 'search-props',
    locale
  })
  const { allPages } = props
  props.posts = allPages?.filter(
    page => page.type === 'Post' && page.status === 'Published'
  )
  delete props.allPages
  return {
    props,
    revalidate: process.env.EXPORT
      ? undefined
      : siteConfig(
          'NEXT_REVALIDATE_SECOND',
          BLOG.NEXT_REVALIDATE_SECOND,
          props.NOTION_CONFIG
        )
  }
}

export default Search
