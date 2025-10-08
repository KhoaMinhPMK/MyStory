# Admin Image Management System

## Hệ thống quản lý ảnh cho admin panel

### 📂 Cấu trúc thư mục ảnh

```
public/
  assets/
    thumnail/        # Ảnh bìa truyện (600x800px, tỷ lệ 3:4)
      1.png
      2.png
      ...
    background/      # Ảnh nền hero section (1920x1080px, tỷ lệ 16:9)
      hero-1.jpg
      hero-2.jpg
    logo/            # Logo website
      logo.svg
      logo-light.svg
    avatar/          # Avatar user
      default.png
```

### 🔧 Asset Configuration

File: `src/config/assets.config.ts`

```typescript
// Base URL configuration
const BASE_URL = process.env.NEXT_PUBLIC_CDN_URL || '';
const ASSETS_PATH = '/assets';
const THUMBNAIL_PATH = `${ASSETS_PATH}/thumnail`;
const BACKGROUND_PATH = `${ASSETS_PATH}/background`;
const LOGO_PATH = `${ASSETS_PATH}/logo`;
const AVATAR_PATH = `${ASSETS_PATH}/avatar`;

// Helper functions
export const getThumbnailUrl = (filename: string): string => {
  return getAssetUrl(`${THUMBNAIL_PATH}/${filename}`);
};
```

### 📸 Image Upload Specifications

#### 1. Thumbnail (Ảnh bìa truyện)

**Kích thước:**
- Width: 600px
- Height: 800px
- Aspect Ratio: 3:4

**File:**
- Max Size: 2MB
- Formats: JPEG, PNG, WebP
- Naming: số thứ tự (1.png, 2.png, ...)

**Optimization:**
- Nén ảnh trước khi upload
- Sử dụng WebP nếu có thể (dung lượng nhỏ hơn)
- Quality: 85-90%

#### 2. Background (Ảnh nền)

**Kích thước:**
- Width: 1920px
- Height: 1080px
- Aspect Ratio: 16:9

**File:**
- Max Size: 5MB
- Formats: JPEG, WebP
- Naming: hero-{number}.jpg

#### 3. Logo

**Kích thước:**
- SVG (vector) - preferred
- PNG: 512x512px (transparent background)

**File:**
- Max Size: 500KB
- Formats: SVG, PNG
- Naming: logo.svg, logo-light.svg

#### 4. Avatar

**Kích thước:**
- Square: 200x200px
- Aspect Ratio: 1:1

**File:**
- Max Size: 500KB
- Formats: JPEG, PNG, WebP
- Naming: {userId}.png hoặc default.png

### 🎯 Quy trình upload ảnh

#### Bước 1: Validate file

```typescript
import { validateImageFile, IMAGE_UPLOAD_CONFIG } from '@/config/assets.config';

// Trong admin panel
const handleFileUpload = async (file: File, type: 'thumbnail' | 'background') => {
  // Validate
  const validation = validateImageFile(file, type);
  if (!validation.isValid) {
    alert(validation.error);
    return;
  }
  
  // Continue upload...
};
```

#### Bước 2: Resize & Optimize (client-side)

```typescript
import { IMAGE_UPLOAD_CONFIG } from '@/config/assets.config';

const resizeImage = (file: File, type: 'thumbnail' | 'background'): Promise<Blob> => {
  return new Promise((resolve, reject) => {
    const config = IMAGE_UPLOAD_CONFIG[type];
    const reader = new FileReader();
    
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = config.dimensions.width;
        canvas.height = config.dimensions.height;
        
        const ctx = canvas.getContext('2d');
        ctx?.drawImage(img, 0, 0, canvas.width, canvas.height);
        
        canvas.toBlob(
          (blob) => {
            if (blob) resolve(blob);
            else reject(new Error('Failed to resize'));
          },
          file.type,
          0.9 // Quality 90%
        );
      };
      img.src = e.target?.result as string;
    };
    
    reader.readAsDataURL(file);
  });
};
```

#### Bước 3: Generate unique filename

```typescript
import { generateFilename } from '@/config/assets.config';

const newFilename = generateFilename('story', 'png');
// Output: story-1703123456789-abc123.png
```

#### Bước 4: Upload to server

```typescript
const uploadToServer = async (blob: Blob, filename: string, type: string) => {
  const formData = new FormData();
  formData.append('file', blob, filename);
  formData.append('type', type);
  
  const response = await fetch('/api/admin/upload', {
    method: 'POST',
    body: formData,
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  
  if (!response.ok) {
    throw new Error('Upload failed');
  }
  
  const data = await response.json();
  return data.url; // Return URL của ảnh đã upload
};
```

### 📊 Story Data Structure

Khi thêm/sửa truyện trong admin panel:

```typescript
{
  id: 'auto-generated',
  title: 'Tên truyện',
  author: 'Tác giả',
  description: 'Mô tả',
  thumbnail: getThumbnailUrl('20.png'), // Use helper function
  background: getBackgroundUrl('hero-1.jpg'),
  // ... other fields
}
```

### 🔄 CDN Migration

Để chuyển sang CDN sau này, chỉ cần:

1. Upload tất cả ảnh lên CDN
2. Set environment variable:
   ```env
   NEXT_PUBLIC_CDN_URL=https://cdn.mystory.com
   ```
3. Tất cả URL sẽ tự động update!

**Before CDN:**
```
/assets/thumnail/1.png
```

**After CDN:**
```
https://cdn.mystory.com/assets/thumnail/1.png
```

### 🛡️ Security Best Practices

1. **Authentication:** Chỉ admin mới được upload
2. **File Validation:** Check extension, MIME type, file size
3. **Virus Scan:** Scan file trước khi save (optional)
4. **Rate Limiting:** Giới hạn số lần upload/minute
5. **Sanitize Filename:** Remove special characters, prevent path traversal

### 📝 Admin Panel Features (Future Implementation)

#### Upload Form
```tsx
<form>
  <input type="file" accept="image/jpeg,image/png,image/webp" />
  <select name="type">
    <option value="thumbnail">Thumbnail</option>
    <option value="background">Background</option>
  </select>
  <button type="submit">Upload</button>
</form>
```

#### Image Preview
- Show preview before upload
- Display current dimensions
- Show file size
- Warning if size/dimension not match

#### Image Gallery
- Grid view của tất cả ảnh
- Search by filename
- Filter by type
- Delete unused images
- Copy URL to clipboard

#### Storage Statistics
- Total images count
- Total storage used
- Most used images
- Unused images (not linked to any story)

### 🔗 Integration với Story Form

```tsx
// Admin Story Form Component
const StoryForm = () => {
  const [thumbnail, setThumbnail] = useState('');
  
  const handleThumbnailUpload = async (file: File) => {
    // Validate
    const validation = validateImageFile(file, 'thumbnail');
    if (!validation.isValid) {
      alert(validation.error);
      return;
    }
    
    // Resize
    const resizedBlob = await resizeImage(file, 'thumbnail');
    
    // Generate filename
    const filename = generateFilename('story', 'png');
    
    // Upload
    const url = await uploadToServer(resizedBlob, filename, 'thumbnail');
    
    // Update form state
    setThumbnail(url);
  };
  
  return (
    <form>
      {/* Thumbnail upload */}
      <div>
        <label>Ảnh bìa</label>
        <input 
          type="file" 
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleThumbnailUpload(file);
          }}
        />
        {thumbnail && (
          <img src={thumbnail} alt="Preview" width={150} height={200} />
        )}
      </div>
      
      {/* Other fields... */}
    </form>
  );
};
```

### ✅ Checklist khi upload ảnh mới

- [ ] Ảnh đúng kích thước (600x800 cho thumbnail)
- [ ] Ảnh đã được optimize (< 2MB)
- [ ] File format hợp lệ (JPEG, PNG, WebP)
- [ ] Đặt tên file theo quy ước (số thứ tự)
- [ ] Test ảnh hiển thị đúng trên các màn hình
- [ ] Update story data với URL mới
- [ ] Xóa ảnh cũ nếu không dùng nữa

### 📚 References

- Next.js Image Optimization: https://nextjs.org/docs/app/building-your-application/optimizing/images
- WebP Format: https://developers.google.com/speed/webp
- Image Compression: https://tinypng.com/
- CDN Best Practices: https://web.dev/content-delivery-networks/
