import ProductManager from "../dao/managers/product.manager.js";
const productManager = new ProductManager();

export const getProducts = async (req, res) => {
    try {
        const { page = 1, limit = 10, sort, query } = req.query;

        let filter = {};
        if (query) {
            filter = {
                $or: [
                    { category: query },
                    { status: query === "true" }
                ]
            };
        }

        let sortOption = {};
        if (sort === "asc") sortOption.price = 1;
        if (sort === "desc") sortOption.price = -1;

        const result = await productManager.paginate(filter, {
            page,
            limit,
            sort: sortOption,
            lean: true
        });

        const baseUrl = `http://localhost:8080/api/products`;
        const prevLink = result.hasPrevPage ? `${baseUrl}?page=${result.prevPage}` : null;
        const nextLink = result.hasNextPage ? `${baseUrl}?page=${result.nextPage}` : null;

        res.json({
            status: "success",
            payload: result.docs,
            totalPages: result.totalPages,
            page: result.page,
            prevPage: result.prevPage,
            nextPage: result.nextPage,
            hasPrevPage: result.hasPrevPage,
            hasNextPage: result.hasNextPage,
            prevLink,
            nextLink
        });

    } catch (error) {
        res.status(500).json({ status: "error", error: error.message });
    }
  };