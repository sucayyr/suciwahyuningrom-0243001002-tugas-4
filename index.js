const { Sequelize, DataTypes, Op } = require('sequelize')

// koneksi sqlite
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './database.sqlite'
})

// MODEL CATEGORY
const Category = sequelize.define('Category', {
  name: DataTypes.STRING,
  description: DataTypes.STRING
})

// MODEL PRODUCT
const Product = sequelize.define('Product', {
  name: DataTypes.STRING,
  stock: DataTypes.INTEGER
})

// RELASI 1 CATEGORY PUNYA BANYAK PRODUCT
Category.hasMany(Product)
Product.belongsTo(Category)

async function main() {
  await sequelize.sync({ force: true })
  console.log("Database siap!")

  // CREATE CATEGORY
  const makanan = await Category.create({
    name: "Makanan",
    description: "Kategori makanan"
  })

  const minuman = await Category.create({
    name: "Minuman",
    description: "Kategori minuman"
  })

  // CREATE PRODUCT
  await Product.create({
    name: "Nasi Goreng",
    stock: 10,
    CategoryId: makanan.id
  })

  await Product.create({
    name: "Es Teh",
    stock: 2,
    CategoryId: minuman.id
  })

  // SEARCH
  const search = await Product.findAll({
    where: {
      name: {
        [Op.like]: "%Es%"
      }
    }
  })

  console.log("SEARCH:", JSON.stringify(search, null, 2))

  // PAGINATION
  const pagination = await Product.findAll({
    limit: 1,
    offset: 0
  })

  console.log("PAGINATION:", JSON.stringify(pagination, null, 2))

  // FILTER STOK RENDAH
  const stokRendah = await Product.findAll({
    where: {
      stock: {
        [Op.lt]: 5
      }
    }
  })

  console.log("STOK RENDAH:", JSON.stringify(stokRendah, null, 2))
}

main()