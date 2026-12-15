#!/usr/bin/env bash
# Serve the site locally with live reload at http://localhost:4000
set -euo pipefail
cd "$(dirname "$0")"

export PATH="$(ruby -e 'print Gem.user_dir')/bin:$PATH"

exec bundle exec jekyll serve --livereload "$@"
