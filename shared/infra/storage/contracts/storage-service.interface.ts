export interface IStorageService {
  /**
   * Upload a file to public storage
   * @returns The public URL of the uploaded file
   */
  uploadPublic(fileBuffer: Buffer, filename: string, mimetype: string, folder?: string): Promise<string>;

  /**
   * Upload a file to private storage
   * @returns The key/path of the uploaded file (not a public URL)
   */
  uploadPrivate(fileBuffer: Buffer, filename: string, mimetype: string, folder?: string): Promise<string>;

  /**
   * Delete a file from public storage
   */
  deletePublic(url: string): Promise<void>;

  /**
   * Delete a file from private storage
   */
  deletePrivate(key: string): Promise<void>;

  /**
   * Copy a file in private storage
   */
  copyPrivate(sourceKey: string, destinationKey: string): Promise<void>;

  /**
   * Generate a signed URL for a private file
   */
  getSignedUrl(key: string, expiresIn?: number): Promise<string>;
}

export const IStorageService = Symbol('IStorageService');
