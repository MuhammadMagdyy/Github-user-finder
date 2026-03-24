# GitHub User Finder

A minimal and elegant React app to search GitHub users and display profile information.

![GitHub Profile Finder screenshot](./p.jpeg)
## Live Demo
(If deployed with GitHub Pages)

`https://MuhammadMagdyy.github.io/Github-user-finder`

## Features

- Search GitHub user by username (GitHub REST API)
- Displays:
  - avatar
  - full name or login
  - join date
  - public repositories
  - followers
  - following
- Light/dark mode toggle (icon button)
- Responsive minimal card UI
- Good UX for mobile and desktop

## File Structure

- `src/components/github-profile-finder/index.jsx` - main finder component
- `src/components/github-profile-finder/user.jsx` - card view for user profile
- `src/components/github-profile-finder/styles.css` - theme and layout styling
- `src/components/random-color/index.jsx` - random color generator component
- `src/App.js` - app root

## Installation

```bash
cd "/Users/muhammadmagdy/Desktop/React Projects/ProjectA/my-app"
npm install
npm start
```

Open `http://localhost:3000`.

## Usage

1. Enter a GitHub username in the input.
2. Click the `Search` button.
3. Toggle light/dark mode using the moon/sun icon.
4. View profile stats: public repos, followers, following.

## Deployment (GitHub Pages)

1. Add to `package.json`:

```json
"homepage": "https://MuhammadMagdyy.github.io/Github-user-finder",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d build"
}
```

2. Install `gh-pages`:

```bash
npm install --save-dev gh-pages
```

3. Deploy:

```bash
npm run deploy
```

## Troubleshooting

- If `git push` fails with auth issues, use HTTPS remote and a personal access token.
- Ensure GitHub API rate limit does not block requests.

## License
By Muhammad Magdy
