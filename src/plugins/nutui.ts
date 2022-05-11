import { Button, Navbar, Icon,  Tabs, TabPane, Tabbar, TabbarItem } from '@nutui/nutui-taro';

export default function mountedNutui (app: any) {
  app.use(Button);
  app.use(Navbar);
  app.use(Icon);
  app.use(Tabs);
  app.use(TabPane);
  app.use(Tabbar);
  app.use(TabbarItem);
}

