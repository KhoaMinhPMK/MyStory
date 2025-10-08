/**
 * Asset Management Configuration
 * Quản lý đường dẫn assets một cách tập trung
 * Dễ dàng thay đổi khi migrate sang CDN hoặc cloud storage
 */

// Base paths
export const ASSET_BASE_PATH = '/assets';
export const THUMBNAIL_PATH = `${ASSET_BASE_PATH}/thumnail`;
export const BACKGROUND_PATH = `${ASSET_BASE_PATH}/backgrounds`;
export const LOGO_PATH = `${ASSET_BASE_PATH}/logo`;
export const AVATAR_PATH = `${ASSET_BASE_PATH}/avatars`;

/**
 * Get full asset URL
 * Hỗ trợ local assets và CDN URLs
 */
export const getAssetUrl = (path: string): string => {
  // Nếu đã là URL đầy đủ (CDN), return luôn
  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }
  
  // Nếu có CDN URL trong env, dùng CDN
  const cdnUrl = process.env.NEXT_PUBLIC_CDN_URL;
  if (cdnUrl) {
    return `${cdnUrl}${path}`;
  }
  
  // Fallback về local assets
  return path;
};

/**
 * Get thumbnail URL by filename
 * @param filename - Tên file (ví dụ: "1.png", "story-001.jpg")
 */
export const getThumbnailUrl = (filename: string): string => {
  return getAssetUrl(`${THUMBNAIL_PATH}/${filename}`);
};

/**
 * Get background URL
 * @param filename - Tên file background
 */
export const getBackgroundUrl = (filename: string): string => {
  return getAssetUrl(`${BACKGROUND_PATH}/${filename}`);
};

/**
 * Get logo URL
 * @param filename - Tên file logo
 */
export const getLogoUrl = (filename: string): string => {
  return getAssetUrl(`${LOGO_PATH}/${filename}`);
};

/**
 * Get avatar URL
 * @param filename - Tên file avatar
 */
export const getAvatarUrl = (filename: string): string => {
  return getAssetUrl(`${AVATAR_PATH}/${filename}`);
};

/**
 * Default/Placeholder images
 */
export const DEFAULT_THUMBNAIL = getThumbnailUrl('placeholder.png');
export const DEFAULT_AVATAR = getAvatarUrl('default-avatar.png');
export const DEFAULT_BACKGROUND = getBackgroundUrl('default-bg.png');

/**
 * Image upload configuration
 * Dùng cho admin panel upload ảnh
 */
export const IMAGE_UPLOAD_CONFIG = {
  thumbnail: {
    maxSize: 2 * 1024 * 1024, // 2MB
    allowedTypes: ['image/jpeg', 'image/png', 'image/webp'],
    dimensions: {
      width: 600,
      height: 800,
      aspectRatio: 3 / 4
    }
  },
  background: {
    maxSize: 5 * 1024 * 1024, // 5MB
    allowedTypes: ['image/jpeg', 'image/png', 'image/webp'],
    dimensions: {
      width: 1920,
      height: 1080,
      aspectRatio: 16 / 9
    }
  },
  avatar: {
    maxSize: 1 * 1024 * 1024, // 1MB
    allowedTypes: ['image/jpeg', 'image/png', 'image/webp'],
    dimensions: {
      width: 400,
      height: 400,
      aspectRatio: 1
    }
  }
};

/**
 * Validate image file
 * Dùng trong admin panel khi upload
 */
export const validateImageFile = (
  file: File,
  type: 'thumbnail' | 'background' | 'avatar'
): { valid: boolean; error?: string } => {
  const config = IMAGE_UPLOAD_CONFIG[type];
  
  // Check file size
  if (file.size > config.maxSize) {
    return {
      valid: false,
      error: `File quá lớn. Kích thước tối đa: ${config.maxSize / 1024 / 1024}MB`
    };
  }
  
  // Check file type
  if (!config.allowedTypes.includes(file.type)) {
    return {
      valid: false,
      error: `Định dạng không hợp lệ. Chỉ chấp nhận: ${config.allowedTypes.join(', ')}`
    };
  }
  
  return { valid: true };
};

/**
 * Generate unique filename for uploads
 * Format: {prefix}-{timestamp}-{random}.{ext}
 */
export const generateFilename = (originalName: string, prefix: string = 'img'): string => {
  const ext = originalName.split('.').pop();
  const timestamp = Date.now();
  const random = Math.random().toString(36).substring(2, 8);
  return `${prefix}-${timestamp}-${random}.${ext}`;
};
