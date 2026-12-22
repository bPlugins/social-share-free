import { useEffect, useState } from 'react';
import useWPAjax from '../../../../bpl-tools/hooks/useWPAjax';

const useBlocksSettings = (action, nonce) => {
	const [internalStatus, setInternalStatus] = useState(null);

	// Ask on mount only when PHP gave an action. Without one, wp.ajax posted an empty
	// action and admin-ajax.php answered 400 on every dashboard visit.
	const { data, saveData, refetch, isLoading } = useWPAjax(
		action,
		{ _wpnonce: nonce },
		false
	);

	useEffect(() => {
		if (nonce && action) {
			refetch();
		}
	}, [nonce, action]);

	useEffect(() => {
		if (!isLoading && data) {
			setInternalStatus('');
		}
	}, [data, isLoading]);

	const saveToBackend = async (updatedBlocksName) => {
		try {
			setInternalStatus('loading');

			const response = await saveData({
				_wpnonce: nonce,
				data: JSON.stringify(updatedBlocksName)
			});

			setInternalStatus('success');
			return response;
		} catch (error) {
			setInternalStatus('error');
		}
	};

	return {
		data: Array.isArray(data) ? data : [],
		internalStatus,
		saveToBackend,
		isLoading
	};
};

export default useBlocksSettings;
