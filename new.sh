#!/usr/bin/env bash
# usage: ./new.sh hobbies/literature/ernest-hemingway "Ernest Hemingway"
set -e
dir="$1"
title="$2"
if [ -z "$dir" ] || [ -z "$title" ]; then
  echo "usage: ./new.sh <path> \"<title>\""
  exit 1
fi
if [ -e "$dir/index.md" ]; then
  echo "$dir/index.md already exists"
  exit 1
fi
mkdir -p "$dir"
cat > "$dir/index.md" <<PAGE
---
title: $title
description:
date: $(date +%F)
---

PAGE
echo "created $dir/index.md"
