#!/usr/bin/env bash
# Serve the site locally with live reload at http://localhost:4000
set -euo pipefail
cd "$(dirname "$0")"

export PATH="$HOME/.local/share/gem/ruby/3.0.0/bin:$PATH"

exec bundle exec jekyll serve --livereload "$@"
