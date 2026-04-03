import os
from PIL import Image

src_dir = r"d:\nova-decorative\public\projects"
dst_dir = r"d:\nova-decorative\public\projects-thumb"
size = (500, 500)

if not os.path.exists(dst_dir):
    os.makedirs(dst_dir)

files = [f for f in os.listdir(src_dir) if f.lower().endswith(('.webp', '.jpg', '.png'))]

print(f"Starting thumbnail generation for {len(files)} items...")

for i, f in enumerate(files):
    try:
        with Image.open(os.path.join(src_dir, f)) as img:
            # Maintain aspect ratio and crop to center
            # Find dimensions
            width, height = img.size
            aspect = width / height
            
            # Target 1:1 aspect
            if width > height:
                # Wide image
                new_width = int(aspect * 500)
                img = img.resize((new_width, 500), Image.Resampling.LANCZOS)
                # Crop center
                left = (new_width - 500) / 2
                img = img.crop((left, 0, left + 500, 500))
            else:
                # Tall image
                new_height = int(500 / aspect)
                img = img.resize((500, new_height), Image.Resampling.LANCZOS)
                # Crop center
                top = (new_height - 500) / 2
                img = img.crop((0, top, 500, top + 500))
            
            img.save(os.path.join(dst_dir, f), "WEBP", quality=75, optimize=True)
        if (i+1) % 20 == 0:
            print(f"Processed {i+1}/{len(files)}...")
    except Exception as e:
        print(f"Error processing {f}: {e}")

print("Thumbnail generation complete!")
