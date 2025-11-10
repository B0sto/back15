let products = []; // everything is kept here in memory

function getAllProducts(req, res) {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 5;
  const start = (page - 1) * limit;
  const end = start + limit;
  const paginated = products.slice(start, end);

  res.json({
    total: products.length,
    currentPage: page,
    totalPages: Math.ceil(products.length / limit),
    data: paginated
  });
}

function getProductById(req, res) {
  const id = Number(req.params.id);
  const product = products.find(p => p.id === id);
  if (!product) return res.status(404).json({ error: "Product not found" });
  res.json(product);
}


function createProduct(req, res) {
  const source = req.body && Object.keys(req.body).length ? req.body : req.query;
  const { name, price, category, isExpire } = source;

  if (!name) return res.status(400).json({ error: "Name is required" });
  if (price > 200) return res.status(400).json({ error: "Price cannot exceed 200" });

  const newProduct = {
    id: products.length ? products[products.length - 1].id + 1 : 1,
    name,
    price,
    category,
    isExpire: !!isExpire,
  };
  products.push(newProduct);
  return res.status(201).json(newProduct);
}


function updateProduct(req, res) {
  const id = Number(req.params.id);
  const { name, price, category, isExpire } = req.body;

  const index = products.findIndex(p => p.id === id);
  if (index === -1) return res.status(404).json({ error: "Product not found" });
  if (price && price > 200) return res.status(400).json({ error: "Price cannot exceed 200" });
  if (name === "") return res.status(400).json({ error: "Name is required" });

  products[index] = {
    ...products[index],
    ...(name && { name }),
    ...(price && { price }),
    ...(category && { category }),
    ...(isExpire !== undefined && { isExpire })
  };

  res.json(products[index]);
}

// DELETE product (for admin)
function deleteProduct(req, res) {
  const id = Number(req.params.id);
  const index = products.findIndex(p => p.id === id);
  if (index === -1) return res.status(404).json({ error: "Product not found" });
  products.splice(index, 1);
  res.json({ message: "Product deleted successfully" });
}

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
};
