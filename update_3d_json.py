import json
import os
import re

excel_data_path = r'd:\nova-decorative\excel_data.json' # I hope it still exists or I can just use product IDs
image_folder = r'd:\nova-decorative\public\productimages\3d wall panels'

def norm(s):
    return re.sub(r'[^a-zA-Z0-9]', '', str(s)).lower().replace('almnd', 'almond')

# Load Excel Data if available (to get specs)
try:
    with open(excel_data_path, 'r') as f:
        excel_data = json.load(f)
except:
    excel_data = []

product_info = {}
cur_p = None
for r in excel_data:
    pt = str(r.get('Product Title', ''))
    if pt and pt != 'Product Title' and pt != 'NaN':
        try: cur_p = str(int(float(pt)))
        except: cur_p = pt
        product_info[cur_p] = {
            "name": f"3D Wall Panel {cur_p}",
            "features": [f.strip() for f in str(r.get('Features', '')).split(',') if f.strip()],
            "specs": {
                "size": "20x20inch",
                "thickness": "0.90mm",
                "material": "PVC",
                "finish": "Matte Finish",
                "weight": "0.2kg/panel"
            },
            "applications": [a.strip() for a in str(r.get('Applications', '')).split(',') if a.strip()],
            "excel_colors": []
        }
    
    color = str(r.get('Main Color Name', '')).strip()
    if color and color != 'Main Color Name' and cur_p:
        product_info[cur_p]["excel_colors"].append(color)

# Default specs if no excel data for 701+
# (3D wall panels often have different numeric ranges)
def get_default_info(p_num):
    return {
        "name": f"3D Wall Panel {p_num}",
        "features": ["Lightweight", "Moisture Proof", "Easy Installation"],
        "specs": {"size": "20x20inch", "thickness": "0.90mm", "material": "PVC", "finish": "Matte Finish", "weight": "0.2kg/panel"},
        "applications": ["Banquet Hall", "Royal Bedroom", "Living Area"],
        "excel_colors": []
    }

# Process Folders and Images
final_products = []
for p_num in sorted(os.listdir(image_folder)):
    folder_path = os.path.join(image_folder, p_num)
    if not os.path.isdir(folder_path): continue
    
    info = product_info.get(p_num, get_default_info(p_num))
    
    product = {
        "id": p_num,
        "name": info["name"],
        "category": "3d-wall-panels",
        "priceRange": "", 
        "image": "", 
        "colorName": "", 
        "variants": [],
        "description": "Architectural 3D wall panels that add depth and texture to any space. Easy glue-up installation with stunning geometric detailing in premium PVC.",
        "features": info["features"],
        "specs": info["specs"],
        "applications": info["applications"]
    }
    
    files = [f for f in os.listdir(folder_path) if f.lower().endswith('.webp')]
    files.sort()
    
    for i, f in enumerate(files):
        f_name_cleaned = os.path.splitext(f)[0]
        color_from_file = re.sub(f"^{p_num}\\s*", "", f_name_cleaned, flags=re.IGNORECASE)
        
        display_name = color_from_file
        norm_file_color = norm(color_from_file)
        
        # Try to find a better name in Excel colors if they exist
        for ex_c in info["excel_colors"]:
            if norm(ex_c) in norm_file_color:
                display_name = ex_c
                if 'new' in color_from_file.lower() and 'new' not in display_name.lower():
                    display_name += " (New)"
                break
        
        rel_path = f"/productimages/3d wall panels/{p_num}/{f}"
        variant_id = f"{product['id']}-{i+1}"
        
        variant = {
            "id": variant_id,
            "colorName": display_name,
            "image": rel_path,
            "images": [rel_path] # Each variant has exactly its own image
        }
        product["variants"].append(variant)
        if not product["image"]:
            product["image"] = rel_path
            product["colorName"] = display_name

    if product["variants"]:
        final_products.append(product)

with open('d:\\nova-decorative\\src\\data\\categories\\3d-wall-panels.json', 'w', encoding='utf-8') as f:
    json.dump(final_products, f, indent=4, ensure_ascii=False)

v_total = sum(len(p["variants"]) for p in final_products)
print(f"Generated {len(final_products)} products with total {v_total} variants.")
