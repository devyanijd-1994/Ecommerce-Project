import Product from "../models/Product.js"

// Add Product (admin only)

const addProduct = async(req, res) => {
  try {
    const {name, price, description,image, category,  countInStock} = req.body

    if(!name || !price ||!description || !image || !category || !countInStock){
      return res.status(400).json({message: "All field required"});
    }

    const product = new Product({
      name, 
      price,
      description,
      image,
      category, 
      countInStock
    });

    const savedProduct = await product.save();
    return res.status(400).json({message: "Product Added", savedProduct})

  } catch (error) {
    return res.status(500).json({message: error.message})
  }
}

export default addProduct