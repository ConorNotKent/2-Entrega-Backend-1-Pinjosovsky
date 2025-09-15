class ProductsService{
    constructor(productsDao){
        this.productsDao=productsDao
    }

    async getAllProducts(){
        const products=await this.productsDao.getProducts()
        return products
    }

    async getProductbyId(id){
        if (!id){
            throw new Error("Producto no encontrado");
        }else{
            const productoEncontrado=await this.productsDao.getProductbyId(id)
            if(!productoEncontrado){
                throw new Error("Producto no encontrado");
            }else{
             return productoEncontrado   
            }
            
        }
    }

    async addProduct(product){
        const requerimientos=["title", "description", "code", "price", "status", "stock", "category"]
        const requerimientosFaltantes=requerimientos.filter((field)=> !product[field])

        if(requerimientosFaltantes.length>0){
            throw new Error(`Falta rellenar los campos ${requerimientosFaltantes}`)
        }else{
            const productoNuevo=await this.productsDao.addProduct(product)
            return productoNuevo
        }
    }

    async updateProduct(infoNueva,id){
        if(!id || !infoNueva){
            throw new Error("Falta informacion para la acutalizacion");
        }else{
            const existe=this.productsDao.getProductbyId(id)
            if(!existe){
                throw new Error("Producto no encontrado");
            }else{
                const productoActualizado= await this.productsDao.updateProduct(infoNueva, id)
                return productoActualizado
            }
        }
    }

    async deleteProduct(id){
        if(!id){
            throw new Error("Falta el id");
        }else{
            const listaNueva= await this.productsDao.deleteProduct(id)
            return listaNueva
        }
    }
}

module.exports=ProductsService