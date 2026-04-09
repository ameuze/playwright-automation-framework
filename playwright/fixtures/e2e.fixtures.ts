import { test as base } from '@playwright/test';

type E2EFixture = {};

export const e2eFixture = base.extend<E2EFixture>({});
