type RefundAPIResponse = {
	id: string;
	userId: string;
	name: string;
	category: CategoriesAPIEnun;
	amount: number;
	user: {
		name: string;
	};
	filename: string;
};

type RefundsPaginationAPIResponse = {
	refunds: RefundAPIResponse[];
	pagination: {
		page: number;
		perPage: number;
		totalRecords: number;
		totalPages: number;
	};
};
