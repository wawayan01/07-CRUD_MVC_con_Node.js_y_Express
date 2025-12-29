const fs = require("fs");
const path = require("path");

let categorias = [];

/*const categorias = [
    { id: 1, nombre: "Categoria 1" },
    { id: 2, nombre: "Categoria 2" },
    { id: 3, nombre: "Categoria 3" },
];*/

// formulario de crear //
const create =  (req, res)=>{
    res.render("categorias/create");
};  

// accion de guardar //
const store =  (req, res) => {
    const { nombre } = req.body;
    const categoria = {
        id: Date.now(),
        nombre,
    };
    categorias.push(categoria);
    fs.writeFileSync(path.resolve(__dirname, "../../categorias.json"), JSON.stringify(categorias));
    res.redirect("/categorias");
}; 

// pagina principal //
const index =  (req, res) => {
    try { 
        categorias = JSON.parse(fs.readFileSync(path.resolve(__dirname, "../../categorias.json"), "utf-8"));  
    } catch (error) { 
        categorias = []; 
    }
   
    res.render("categorias/index", { categorias });
};

// filtrar o buscar categoria //
const show =  (req, res) => {
    categorias = JSON.parse(fs.readFileSync(path.resolve(__dirname, "../../categorias.json"), "utf-8"));
    const { id } = req.params;
    const categoria = categorias.find((categoria) => categoria.id == id);
    if(!categoria){ return res.status(404).send("No existe la categoria");}
    res.render("categorias/show", { categoria });
};

// formulario editar //
const edit = (req, res) => {
    categorias = JSON.parse(fs.readFileSync(path.resolve(__dirname, "../../categorias.json"), "utf-8"));
    const { id } = req.params;
    const categoria = categorias.find((categoria) => categoria.id == id);
    if(!categoria){
        return res.status(404).send("No existe la categoria");
    }
    res.render("categorias/edit", { categoria });
};

// accion actualizar
const update = (req, res) => {
    categorias = JSON.parse(fs.readFileSync(path.resolve(__dirname, "../../categorias.json"), "utf-8"));
    const { id } = req.params;
    const { nombre } = req.body;
    const categoria = categorias.find((categoria) => categoria.id == id);
        if(!categoria){
            return res.status(404).send("No existe la categoria");
        }
        categoria.nombre = nombre;
        fs.writeFileSync(path.resolve(__dirname, "../../categorias.json"), JSON.stringify(categorias));
        res.redirect("/categorias");
};

//  accion eliminar
const destroy = (req, res) => {
    categorias = JSON.parse(fs.readFileSync(path.resolve(__dirname, "../../categorias.json"), "utf-8"));
   const { id } = req.params;
   const index = categorias.findIndex((categoria) => categoria.id == id);
        if(index == -1){
            return res.status(404).send("No existe la categoria");
        }
        categorias.splice(index, 1);
        fs.writeFileSync(path.resolve(__dirname, "../../categorias.json"), JSON.stringify(categorias));
        res.redirect("/categorias");
};

module.exports = {
    create,
    store,
    index,
    show,
    edit,
    update,
    destroy,
};