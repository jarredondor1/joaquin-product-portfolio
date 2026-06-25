#!/usr/bin/env bash
set -euo pipefail

cd "/Users/joaquinarredondo/Documents/Codex/2026-06-23/use-documents-to-create-edit-redline/outputs/portfolio"

echo "Publishing Joaquin Arredondo product portfolio..."
echo "Repository: https://github.com/jarredondor1/joaquin-product-portfolio"
echo

git status --short --branch
git push -u origin main
