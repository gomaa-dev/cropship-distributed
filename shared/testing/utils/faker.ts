// Now we can use a standard import without @ts-expect-error
import { faker } from '@faker-js/faker';

/**
 * Deterministic Seeding:
 * Ensures random data is consistent across test runs in all 4 worktrees.
 */
faker.seed(123);

export { faker };
