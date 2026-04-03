import os

img_dir = r"d:\nova-decorative\public\projects"
files = [f for f in os.listdir(img_dir) if f.lower().endswith(('.webp', '.jpg', '.png'))]

projects_data = "export const PROJECTS: Project[] = [\n"
for i, f in enumerate(files):
    projects_data += f"  {{\n    id: {i+1},\n    title: '',\n    location: '',\n    image: '/projects/{f}',\n    thumbnail: '/projects-thumb/{f}',\n    category: '',\n  }},\n"
projects_data += "];\n"

with open(r"d:\nova-decorative\projects_data.txt", "w") as f:
    f.write(projects_data)
