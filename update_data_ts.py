import sys

with open(r"d:\nova-decorative\projects_data.txt", "r") as f:
    new_projects_block = f.read()

with open(r"d:\nova-decorative\data.ts", "r") as f:
    content = f.read()

# Find the start and end of the PROJECTS array
start_marker = "export const PROJECTS: Project[] = ["
end_marker = "];"
# We need to find the specific ]; that ends PROJECTS, which is before TESTIMONIALS
# In the current file, PROJECTS ends at line 185 followed by a newline and line 189 TESTIMONIALS starts.
# Let's find PROJECTS and then find the NEXT ];

start_idx = content.find(start_marker)
if start_idx != -1:
    end_idx = content.find(end_marker, start_idx) + len(end_marker)
    new_content = content[:start_idx] + new_projects_block + content[end_idx:]
    with open(r"d:\nova-decorative\data.ts", "w") as f:
        f.write(new_content)
    print("Successfully updated d:\\nova-decorative\\data.ts")
else:
    print("Could not find PROJECTS marker")
