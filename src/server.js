const express = require("express");
const app = express();
const handlebars = require("express-handlebars");
const path = require("path");

const config=require("../src/config/config")
const ProductsDao= require("../src/dao/productsDao")
const ProductsService= require("../src/service/productsService")

const productsDao= new ProductsDao(config.getFilePath("products.json"))
const productsService= new ProductsService(productsDao)

const { Server } = require("socket.io");

app.engine(
  "hbs",
  handlebars.engine({
    extname: ".hbs",
    defaultLayout: "home",
    partialsDir: path.join(path.join(__dirname, "../views/partials")),
  })
);
app.set("view engine", "hbs");
app.set("views",path.join(__dirname, "../views"));

app.use(express.static(path.join(__dirname, "../public")));

app.use(express.json());


app.get('/realtimeproducts', async(req, res) => {
  const productos = await productsService.getAllProducts();
  res.render('partials/realTimeProducts', { productos });
});

const http = require("http");
const server = http.createServer(app);
const io = new Server(server)

io.on("connection", (socket) => {
  console.log(`hola ${socket.id}`)
    socket.on("ObjetoAEliminar", async (id)=>{
        try {
            await productsService.deleteProduct(id)
             io.emit("productDeleted", id);
        } catch (error) {
            console.error("No se pudo borrar")
        }
    })
    socket.on("ProductoNuevo", async (productoNuevo)=>{
      try {
        const producto=await productsService.addProduct(productoNuevo)
        io.emit("MostrarProducto", producto)
      } catch (error) {
        console.error("No se pudo agregar el producto")
      }
    })
})

server.listen(8080, () => console.log('Servidor corriendo en puerto 8080'));

