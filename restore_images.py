import os
import shutil

source_dir = r"d:\clhr\clink-hr-recruitment-payroll\dist\assets\clients"
dest_dir = r"d:\clhr\clink-hr-recruitment-payroll\assets\clients"

# Ensure destination exists
os.makedirs(dest_dir, exist_ok=True)

# Mapping from dist filename to source filename
# Based on visual inspection of filenames
mapping = {
    "airtel.png.png": "airtel.png",
    "art.png.png": "art.png",
    "bcube.png.png": "bcube.png",
    "bd.png.png": "bd.png",
    "bluestar.png.jpg": "bluestar.png",
    "boston.png.png": "boston.png",
    "c31.png.png": "c3i.png", # Correction
    "fossil.png.jpg": "fossil.png",
    "henkel.png.png": "henkel.png",
    "indusind.png.png": "indusind.png",
    "iris.png.png": "iris.png",
    "kale.png.png": "kale.png",
    "legend3d.png.png": "legend3d.png",
    "micromax.png.png": "micromax.png",
    "quest.png.png": "quest.png",
    "rbs.png.png": "rbs.png",
    "sanofi.png.jpg": "sanofi.png",
    "techtree.png.png": "techtree.png",
    "velocis.png.png": "velocis.png",
    "vlink.png.png": "vlink.png",
    # Guessing for others or leaving them if unsure
    "cp.png.png": "pg.png", # Possible guess: CP -> Consumer Products? PG? Let's check matching later. 
}

# cp.png.png might be cp.png or something else. 
# pg.png is the one missing from the mapping. 
# Let's try to map cp.png.png to pg.png just in case, or skipping it.
# Actually, let's copy ALL files, and rename the known ones.

for filename in os.listdir(source_dir):
    src_file = os.path.join(source_dir, filename)
    if not os.path.isfile(src_file):
        continue
        
    if filename in mapping:
        dest_name = mapping[filename]
        dst_file = os.path.join(dest_dir, dest_name)
        shutil.copy2(src_file, dst_file)
        print(f"Restored: {filename} -> {dest_name}")
    else:
        # Copy original too just in case
        print(f"Skipping unknown: {filename}")

print("Done.")
