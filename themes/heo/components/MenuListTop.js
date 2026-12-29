import { siteConfig } from '@/lib/config'
import { useGlobal } from '@/lib/global'
import CONFIG from '../config'
import { MenuItemDrop } from './MenuItemDrop'

/**
 * 顶部导航：首页 / 归档 / 关于老郑
 * 搜索统一收进顶栏右边的放大镜，不再单独占一个菜单位
 */
export const MenuListTop = props => {
  const { customNav } = props
  const { locale } = useGlobal()

  const customLinks = (customNav || []).filter(
    item => !item?.href?.includes('/search') && item?.name !== locale.NAV.SEARCH
  )

  let links = [
    {
      id: 1,
      icon: 'fa-solid fa-house',
      name: locale.NAV.INDEX,
      href: '/',
      show: siteConfig('HEO_MENU_INDEX', null, CONFIG)
    },
    {
      id: 3,
      icon: 'fas fa-archive',
      name: locale.NAV.ARCHIVE,
      href: '/archive',
      show: siteConfig('HEO_MENU_ARCHIVE', null, CONFIG)
    }
  ].concat(customLinks)

  links = links.filter(link => link && link.show)

  if (links.length === 0) {
    return null
  }

  return (
    <>
      <nav
        id='nav-mobile'
        className='leading-8 justify-center font-light w-full flex'>
        {links.map((link, index) => (
          <MenuItemDrop key={link.id || index} link={link} />
        ))}
      </nav>
    </>
  )
}
