import { createIoCContainer } from './ioc';

import type { User } from './types';

type IoC = ReturnType<typeof createIoCContainer>;

const renderUsers = async (ioc: IoC) => {
  const usersService = ioc.resolve('users');
  const users = await usersService.getUsers();

  const listNode = document.getElementById('users-list');

  users.forEach((user: User) => {
    const listItemNode = document.createElement('li');

    listItemNode.innerHTML = user.name;
    listNode.appendChild(listItemNode);
  });
};

const app = () => {
  const config = (window as any).__CONFIG__;
  delete (window as any).__CONFIG__;

  const ioc = createIoCContainer(config.api);

  ioc.resolve('logger').info('Page is loaded.');

  renderUsers(ioc);
};

window.onload = () => {
  app();
};
