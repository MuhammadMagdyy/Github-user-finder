# GitHub User Finder

A minimal and elegant React app to search GitHub users and display profile information.

![GitHub Profile Finder screenshot](./screenshot.png)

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

MIT

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
