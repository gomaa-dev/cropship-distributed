export abstract class IPasswordService {
  /**
   * Transforms plain text into a secure storage format.
   */
  abstract hash(password: string): Promise<string>;

  /**
   * Verifies a login attempt against a stored credential.
   */
  abstract compare(password: string, hash: string): Promise<boolean>;

  /**
   * Optional: Logic for algorithm upgrades (e.g., if work factor increases)
   */
  abstract needsRehash(hash: string): boolean;
}

