import { createBrowserRouter } from 'react-router-dom';
import App from './pages/App';
import { Character } from './components/Character';

export const router = createBrowserRouter([
	{
		path: '/',
		children: [
			{
				path: '',
				element: <App />,
			},
			{
				path: ':id',
				element: <Character />,
			},
		],
	},
]);
