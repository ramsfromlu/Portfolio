# Deployment Guide

## GitHub
1. Install and authenticate GitHub CLI: `gh auth login`.
2. Initialize and commit: `git init`, `git add .`, `git commit -m "Build developer portfolio"`.
3. Create the repository: `gh repo create ramil-bonifacio-portfolio --public --source=. --push`.

## Vercel
1. Check the current Hobby terms before choosing Vercel for any commercial freelance use.
2. Authenticate: `vercel login`.
3. Deploy: `vercel --prod`.
4. Add `NEXT_PUBLIC_FORMSPREE_ID` to Vercel Environment Variables.

## Contact form
Create a Formspree form and copy its form ID into `NEXT_PUBLIC_FORMSPREE_ID` in `.env.local`.
Set the same variable in Vercel Environment Variables and redeploy. The form stays disabled until the ID is configured.
