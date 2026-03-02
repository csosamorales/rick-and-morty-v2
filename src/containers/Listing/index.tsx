import { useState } from 'react';
import { useGetListing } from '../../hooks/useGetListing';

export const Listing: React.FC = () => {
	const [page, setPage] = useState(0);
	const [nameFilter, setNameFilter] = useState('');
	// to handle pagination
	const [countPages, setCountPages] = useState(0);

	const { data, isLoading } = useGetListing({});

	if (isLoading) {
		return <>Loading</>;
	}

	return <></>;
};
