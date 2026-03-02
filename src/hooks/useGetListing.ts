import { useQuery } from '@tanstack/react-query';
import { getCharacters } from '../services/character';

type UseGetListingArgs = {
	name?: string;
	page?: number;
};

export const useGetListing = ({ name = '', page = 0 }: UseGetListingArgs) => {
	const fetchCharacters = async () => {
		try {
			const listing = await getCharacters();

			return listing.data;
		} catch (error) {
			console.error('Error fetching data:', error);

			throw error;
		}
	};

	return useQuery({
		queryKey: ['listing-characters'],
		queryFn: fetchCharacters,
	});
};
