#!/usr/bin/env sh

# abort on errors
set -e

# get the remote origin url of the current repo to push the deploy to
REMOTE_URL=$(git config --get remote.origin.url)

if [ -z "$REMOTE_URL" ]; then
  echo "Error: No remote 'origin' found. Please add a remote origin to your project."
  exit 1
fi

echo "Deploying to $REMOTE_URL"

# build
npm run build

# navigate into the build output directory
cd dist

# place .nojekyll to bypass Jekyll processing
echo > .nojekyll

git init
git checkout -B main
git add -A
git commit -m 'deploy'

# deploy to gh-pages branch
# Force push to overwrite history on the deploy branch
git push -f "$REMOTE_URL" main:gh-pages

cd -
