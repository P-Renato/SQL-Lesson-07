import { Model, DataTypes } from 'sequelize';
import sequelize from '../utils/db';

class Product extends Model {
    declare title: string;
    declare price: number;
    declare desc: string;
    declare categry: "electronics" | "men" | "women" | "kids";
}

Product.init(
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        title: {
            type: DataTypes.STRING,
            allowNull: false
        },
        price: {
            type: DataTypes.INTEGER,
            defaultValue: 0,
            validate: {
                min: 0
            }
        },
        desc: {
            type: DataTypes.TEXT
        },
        category: {
            type: DataTypes.ENUM("electronics", "men", "women", "kids"),
            allowNull: false
        },
        
    },
    {
        sequelize: sequelize,
        tableName: 'products',
        modelName: 'Product',
        timestamps: true,
        createdAt: 'created_at',
        updatedAt: false,
        charset: 'utf-8'
    }
)

export default Product;