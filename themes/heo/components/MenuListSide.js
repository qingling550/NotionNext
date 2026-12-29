import { siteConfig } from '@/lib/config'
import { useGlobal } from '@/lib/global'
import CONFIG from '../config'
import { MenuItemCollapse } from './MenuItemCollapse'

/**
 * 移动端抽屉菜单：跟顶栏保持一致（首页 / 归档 / 关于老郑 / 搜索）
 */
export const MenuListSide = props => {
  const { customNav } = props
  const { locale } = useGlobal()

  const customLinks = (customNav || []).filter(
    item => !item?.href?.includes('/search') && item?.name !== locale.NAV.SEARCH
  )

  let links = [
    {
      icon: 'fas fa-home',
      name: locale.NAV.INDEX,
      href: '/',
      show: siteConfig('HEO_MENU_INDEX', null, CONFIG)
    },
    {
      icon: 'fas fa-archive',
      name: locale.NAV.ARCHIVE,
      href: '/archive',
      show: siteConfig('HEO_MENU_ARCHIVE', null, CONFIG)
    }
  ].concat(customLinks).concat([
    {
      icon: 'fas fa-search',
      name: locale.NAV.SEARCH,
      href: '/search',
      show: siteConfig('HEO_MENU_SEARCH', null, CONFIG)
    }
  ])

  links = links.filter(link => link && link.show)

  if (links.length === 0) {
    return null
  }

  return (
    <nav className='flex-col space-y-1'>
      {links.map((link, index) => (
        <MenuItemCollapse key={link.id || index} link={link} />
      ))}
    </nav>
  )
}
