// 注册全局组件

import { Navbar, Container } from '@/components/index';

export default function globalComponent (app: any) {
  app.component(Navbar.name, Navbar);
  app.component(Container.name, Container);
}

