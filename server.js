require('dotenv').config()

const app = require('./app')
const sequelize = require('./config/mysql')
const connectMongo = require('./config/mongodb')

const PORT = process.env.PORT || 3000

const start = async () => {
  try {
    await sequelize.authenticate()
    console.log('MySQL conectado com sucesso!')

    await sequelize.sync({ alter: true })
    console.log('Tabelas MySQL sincronizadas!')

    await connectMongo()

    app.listen(PORT, () => {
      console.log(`Servidor rodando na porta ${PORT}`)
    })
  } catch (error) {
    console.error('Erro ao iniciar o servidor:', error)
    process.exit(1)
  }
}

start()