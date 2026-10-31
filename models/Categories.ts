import { DataTypes } from "@sequelize/core/_non-semver-use-at-your-own-risk_/index.js";

import { 
    CreationOptional, 
    InferAttributes, 
    InferCreationAttributes, 
    Model 
} from "@sequelize/core/_non-semver-use-at-your-own-risk_/model.js";

import {
    Attribute, 
    AutoIncrement, 
    CreatedAt, 
    Default, 
    NotNull, 
    PrimaryKey, 
    Table, 
    Unique, 
    UpdatedAt
} from "@sequelize/core/decorators-legacy";

@Table({
    tableName: "categories", 
    timestamps: true, 
    underscored: true
})

export class Categories extends Model<InferAttributes<Categories>, InferCreationAttributes<Categories>> {
    @Attribute(DataTypes.BIGINT.UNSIGNED)
    @PrimaryKey
    @AutoIncrement
    declare id: CreationOptional<number>;

    @Attribute(DataTypes.STRING(100))
    @NotNull
    declare name: string

    @Attribute(DataTypes.STRING(255))
    @NotNull
    declare description: string 

    @Attribute(DataTypes.STRING(500))
    declare image_url: string 

    @Attribute(DataTypes.TINYINT(1))
    @Default(1)
    declare isActive: CreationOptional<boolean>

    @CreatedAt
    declare createdAt: CreationOptional<Date>; 

    @UpdatedAt
    declare updatedAt: CreationOptional<Date>; 

}