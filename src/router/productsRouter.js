const express= require("express")
const router=express.Router()
const config=require("../config/config")
const ProductsDao= require("../dao/productsDao")
const ProductsService= require("../service/productsService")
const ProductsControllers=require("../controllers/productsControllers")

const productsDao= new ProductsDao(config.getFilePath("products.json"))
const productsService= new ProductsService(productsDao)
const productsControllers= new ProductsControllers(productsService)

router.get("/", productsControllers.getProducts)
router.get("/:id", productsControllers.getProductbyId)
router.post("/",productsControllers.addProduct)
router.put("/:id", productsControllers.updateProduct)
router.delete("/:id", productsControllers.deleteProduct)

module.exports=router
