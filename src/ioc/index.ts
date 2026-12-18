import IoCContainer from 'ioc-lite';

import { Logger } from '../services/logger';
import { HTTP } from '../services/http';
import { Users } from '../services/users';

import type { ApiConfig } from '../types';

export type IoCResources = {
  config: ApiConfig;
  logger: typeof Logger;
  http: typeof HTTP;
  users: typeof Users;
};

export const createIoCContainer = (config: ApiConfig) => {
  const ioc = new IoCContainer<IoCResources>();

  ioc
    .register('config', config)
    .registerClass('logger', Logger)
    .registerClass('http', HTTP)
    .registerClass('users', Users);

  return ioc;
};
