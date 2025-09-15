class ProductControllers{
    constructor(productsService){
        this.productsService=productsService
    }

    getProducts= async(req, res, next)=>{
        try {
            const products=await this.productsService.getAllProducts()
            return res.render("partials/products", {products})
        } catch (error) {
            next(error)
        }
    }

    getProductbyId= async(req,res,next)=>{
        try {
            const {id}=req.params
            const product=await this.productsService.getProductbyId(id)
            if(!product){
                return res.status(404).json({message: "Producto no encontrado"})
            }else{
                res.json(product)
            }
        } catch (error) {
            next(error)
        }
    }

    addProduct= async (req,res,next)=>{
        try {
            const newProduct=this.productsService.addProduct(req.body)
            res.json(newProduct)
        } catch (error) {
            next(error)
        }
    }

    updateProduct= async (req,res,next)=>{
        try {
            const {id}=req.params
            const productoActualizado= await this.productsService.updateProduct(req.body,id)
            return res.json(productoActualizado)
        } catch (error) {
            next(error)
        }
    }

    deleteProduct= async (req,res,next) =>{
        try {
            const {id}=req.params
            const listaNueva=await this.productsService.deleteProduct(id)
            return res.json(listaNueva)
        } catch (error) {
            next(error)
        }
    }
}

module.exports=ProductControllers