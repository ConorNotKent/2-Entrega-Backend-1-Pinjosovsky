const fs = require("fs/promises");
const crypto = require("crypto");

class ProductManager{
    constructor(filePathProducts){
        this.filePathProducts=filePathProducts
    }
    async #readFile(){
        try {
            const data=await fs.readFile(this.filePathProducts, "utf-8")
            return JSON.parse(data)
        } catch (error) {
            if(error.code==="ENOENT")
                return []
        }
    }

    async #saveFile(products){
        try {
            await fs.writeFile(this.filePathProducts, JSON.stringify(products),"utf-8")
        } catch (error) {
            console.error("No se pudo guardar la informacion")
        }
    }

    #generateId(){
        return crypto.randomUUID()
    }

    async getProducts(){
        try {
            const products=await this.#readFile()
            return products
        } catch (error) {
            throw new Error("No se pueden leer los productos")
        }
    }

    async getProductbyId(idProducto){
        try {
            if (!idProducto){
                console.log("No se proporcionado ningun Id")
            }
            const products=await this.#readFile()
            const productoEncontrado= products.find(producto => producto.id===idProducto)
            if (!productoEncontrado){
                throw new Error("No hay producto con ese ID");
            }else{
                return productoEncontrado                
            }

        } catch (error) {
            throw new Error("No se ha encontrado el producto");
        }
    }

    async addProduct(product){
            
        try {
        const products=await this.#readFile()
        let productoNuevo={
            ...product,
            id:this.#generateId()
        }
        products.push(productoNuevo)  
        await this.#saveFile(products)
        return productoNuevo

        } catch (error) {
            throw new Error("Hay uno o mas campos sin completar")
        }
       
    }

    async updateProduct(updateInfo, idModificar){
        try {
            if(!updateInfo){
                throw new Error("No se ha agregado ninguna informacion nueva")
            }
        const products= await this.#readFile()
        let indexEncontrado= products.findIndex((b)=> b.id === idModificar)

        if(indexEncontrado===-1){
            console.error("Index no encontrado");
            
        }else{
            const productoModificado={
                ...products[indexEncontrado],
                ...updateInfo,
            }

            products[indexEncontrado]=productoModificado
            await this.#saveFile(products)
            return productoModificado            
        }


        } catch (error) {
            throw new Error("no se pudo modificar el objeto"); 
        }

    }

    async deleteProduct(idDelete){
        try {
        const products=await this.#readFile()
            if(!idDelete){
                throw new Error("id no encontrado");
            }
        
        const listaFiltrada= products.filter((producto)=> producto.id !== idDelete)

        if(listaFiltrada.length ===products.length ){
            throw new Error("id no valido");
        }else{
        await this.#saveFile(listaFiltrada)
        return listaFiltrada
            
        } }
        catch (error) {
            throw new Error("No se pudo eliminar el objeto")
        }
    }
}

module.exports=ProductManager