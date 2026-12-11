# Deployment Guide

## GitHub
1. Install and authenticate GitHub CLI: `gh auth login`.
2. Initialize and commit: `git init`, `git add .`, `git commit -m "Build developer portfolio"`.
3. Create the repository: `gh repo create ramil-bonifacio-portfolio --public --source=. --push`.

## Vercel
1. Check the current Hobby terms before choosing Vercel for any commercial freelance use.
2. Authenticate: `vercel login`.
3. Deploy: `vercel --prod`.
4. Set `NEXT_PUBLIC_WEB3FORMS_KEY` if using Web3Forms.

## Contact form
Create a free Web3Forms access key, add it to `.env.local` for local testing and in Vercel Environment Variables for production.
The form remains an honest fallback until this key is configured.
