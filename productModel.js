const mongoose = require('mongoose')
const productSchema = new mongoose.Schema({
    Pname:{
        type:String,
        required:true
    },
        description:{
        type:String,
        required:true,
     
    },

  category: 
  { 
    type: String, required: true

   },

     brand: 
  { 
    type: String, 
    required: true

   },

    price:{
      type:Number,
       required: true
    },
    highlights:{
        type:String,
       required: true 
    },
     
    stock:{
      type:Number,
       required: true
    },
   
     color:{

      type:String,
       required: true
     
    },
    size:{

      type:String,
       required: true
     
    },
    material:{

      type:String,
       required: true
     
    },
    badge:{

      type:String,
      
      
     
    },
     image:{

      type:String,
       required: true
      
     
    },

  
    
})
const product = mongoose.model("product",productSchema)
module.exports = product