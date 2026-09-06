#!/usr/bin/env python3
"""
fix_image_urls.py

Rewrites local "images/..." references in a generated index.html
(both src="images/..." and data-full="images/...") to point at
GitHub's raw LFS media URL instead, so images load correctly on
GitHub Pages even when the images are tracked with Git LFS.

Usage:
    python fix_image_urls.py index.html \
        --user harshu-2001 --repo Our-Love-Life- --branch master

By default this edits the file in place (after making a .bak backup).
Use --output to write to a different file instead.
"""

import re
import sys
import shutil
import argparse

# Matches src="images/..." or data-full="images/..."
PATTERN = re.compile(r'(src="|data-full=")images/')


def build_prefix(user, repo, branch):
    return f"https://media.githubusercontent.com/media/{user}/{repo}/refs/heads/{branch}/images/"


def fix_file(input_path, output_path, user, repo, branch, make_backup):
    with open(input_path, "r", encoding="utf-8") as f:
        content = f.read()

    prefix = build_prefix(user, repo, branch)
    new_content, count = PATTERN.subn(rf'\1{prefix}', content)

    if make_backup and output_path == input_path:
        backup_path = input_path + ".bak"
        shutil.copy2(input_path, backup_path)
        print(f"Backed up original to {backup_path}")

    with open(output_path, "w", encoding="utf-8") as f:
        f.write(new_content)

    print(f"Replaced {count} image reference(s) -> {output_path}")


if __name__ == "__main__":
    ap = argparse.ArgumentParser(
        description="Rewrite local images/ paths to media.githubusercontent.com URLs"
    )
    ap.add_argument("html_path", help="Path to the index.html file to fix")
    ap.add_argument("--user", required=True, help="GitHub username")
    ap.add_argument("--repo", required=True, help="GitHub repository name")
    ap.add_argument("--branch", default="master", help="Branch name (default: master)")
    ap.add_argument("--output", default=None,
                     help="Write to a different file instead of editing in place")
    ap.add_argument("--no-backup", action="store_true",
                     help="Skip creating a .bak backup when editing in place")
    args = ap.parse_args()

    output = args.output or args.html_path
    fix_file(args.html_path, output, args.user, args.repo, args.branch,
              make_backup=not args.no_backup)