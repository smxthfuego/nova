import json
import os

json_path = r'd:\nova-decorative\src\data\categories\3d-wall-panels.json'
img_folder = r'd:\nova-decorative\public\productimages\3d wall panels'

with open(json_path, 'r', encoding='utf-8') as f:
    data = json.load(f)

variants = [v for p in data for v in p['variants']]
all_images_in_json = [v['image'] for v in variants]
unique_images_in_json = set(all_images_in_json)

# Check how many images in JSON are duplicates within the same file
counts = {}
for img in all_images_in_json:
    counts[img] = counts.get(img, 0) + 1

duplicates = {k: v for k, v in counts.items() if v > 1}

print(f"Total Variants in JSON: {len(variants)}")
print(f"Unique Image Paths in JSON: {len(unique_images_in_json)}")
print(f"Total Duplicate Image assignments: {len(all_images_in_json) - len(unique_images_in_json)}")

# Find actual files on disk
files_on_disk = []
for root, dirs, files in os.walk(img_folder):
    for f in files:
        if f.lower().endswith('.webp'):
            files_on_disk.append(os.path.join(root, f))

print(f"Total Files on Disk: {len(files_on_disk)}")

# How many unique images in JSON actually exist?
exists = 0
not_exists = 0
for img in unique_images_in_json:
    full_path = 'd:\\nova-decorative\\public' + img.replace('/', '\\')
    if os.path.exists(full_path):
        exists += 1
    else:
        not_exists += 1

print(f"Unique Images in JSON that EXIST on disk: {exists}")
print(f"Unique Images in JSON that DO NOT EXIST on disk: {not_exists}")

if duplicates:
    print("\nSample of reused images (assigned to multiple variants):")
    for img, count in list(duplicates.items())[:10]:
        print(f"  {img} (Reused {count} times)")
