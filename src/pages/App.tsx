import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Listing } from '../containers/Listing';

import './App.css';

const queryClient = new QueryClient();

function App() {
	return (
		<QueryClientProvider client={queryClient}>
			<Listing />
		</QueryClientProvider>
	);
}

export default App;
