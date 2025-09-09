import {Sequelize} from 'sequelize'

const DbURL = "postgres://postgres:Fla2x1Flu!@localhost:5432/onlineshop"
const sequelize = new Sequelize(DbURL, {logging: false, dialect: 'postgres'});

try {
    await sequelize.authenticate();
    console.log('🔗 DB connection established');
} catch (error) {
    console.error('Connection error: ', error);
}


export default sequelize;