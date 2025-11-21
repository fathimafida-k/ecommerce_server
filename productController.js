const product = require('./productModel');

exports.addProductController = async (req, res) => {
  console.log("inside project controller");
  const { Pname,description,brand,price, stock,color,size,material,
category,badge,highlights} = req.body;

    const image=req.file.filename

  try {
    const newProduct = new product({Pname,description,brand,price, stock,color,size,material,highlights,
category,badge,image});

    await newProduct.save();
    res.status(200).json(newProduct);
  } catch (err) {
    console.error(err);
    res.status(401).json(err)
  }
}

exports.getAllProductController=async(req,res)=>{

 const searchKey  = req.query.search || ""

  try{
    const getAllProduct=await product.find({Pname:{$regex:searchKey,$options:"i"}})
    res.status(200).json(getAllProduct)
  }
  catch(err){
    res.status(401).json(err)
    
  }

}
exports.getProductControllerbyId=async(req,res)=>{

const {id} = req.params

  try{
    const getProductbyId=await product.findById(id)
    res.status(200).json(getProductbyId)
  }
  catch(err){
    res.status(401).json(err)
    
  }

}
exports.deleteProductController=async(req,res)=>{
  const{id}=req.params
  
   try{
    const deleteProduct=await product.findByIdAndDelete({_id:id})
    res.status(200).json(deleteProduct)

   }
   catch(err){
    console.log(err);
    
   }
}