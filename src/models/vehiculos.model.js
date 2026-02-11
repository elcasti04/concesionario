import { DataTypes } from 'sequelize'
import db from '../db/conect.js'

export const Vehiculos = db.define('vehiculos', {
    tipo: {
        type: DataTypes.ENUM('carro', 'moto'),
        allowNull: false
    },
    marca: {
        type: DataTypes.STRING,
        allowNull: false
    },
    modelo: {
        type: DataTypes.STRING,
        allowNull: false
    },
    year: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    imagen: {
        type: DataTypes.STRING,
        allowNull: false
    },
    precio: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
}, {
    timestamps: true
});
