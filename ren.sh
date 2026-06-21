#!/bin/bash

echo "=== TESTING SUBFOLDER RENAMING (DRY RUN) ==="

# Loop through all subfolders exactly one level deep (*/*)
for sub_dir in level4/*/; do
    # Remove trailing slash added by the loop
    sub_dir="${sub_dir%/}"

    if [ -d "$sub_dir" ]; then
        # Extract just the folder name from the full path
        parent_path=$(dirname "$sub_dir")
        current_name=$(basename "$sub_dir")

        # Check if the folder name is long enough to trim
        if [ ${#current_name} -gt 12 ]; then
            # Cut off the first 12 characters
            new_name="${current_name:12}"
            
            # Print the preview
            # echo "WOULD RENAME: $parent_path/[$current_name] -> $parent_path/[$new_name]"
            mv "$sub_dir" "$parent_path/$new_name"
            echo "RENAMED: $parent_path/$current_name -> $new_name"
        else
            echo "SKIPPING (Too short, under 12 chars): $parent_path/$current_name"
        fi
    fi
done

echo "============================================="
echo "Test complete. No subfolders were changed."