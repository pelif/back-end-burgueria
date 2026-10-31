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
    tableName: "users", 
    timestamps: true, 
    underscored: true
})

export class User extends Model<InferAttributes<User>, InferCreationAttributes<User>> {
    @Attribute(DataTypes.BIGINT.UNSIGNED)
    @PrimaryKey
    @AutoIncrement
    declare id: CreationOptional<number>;

    @Attribute(DataTypes.STRING(100))
    @NotNull
    declare name: string

    @Attribute(DataTypes.STRING(150))
    @NotNull
    @Unique
    declare email: string;

    @Attribute(DataTypes.STRING(255))
    @NotNull
    declare passwordHash: string;

    @Attribute(DataTypes.ENUM("admin", "staff"))
    @NotNull
    @Default("staff")
    declare role: CreationOptional<"admin" | "staff">;

    @Attribute(DataTypes.BOOLEAN)
    @NotNull
    @Default(true)
    declare isActive: CreationOptional<boolean>;

    @CreatedAt
    declare createdAt: CreationOptional<Date>;

    @UpdatedAt
    declare updatedAt: CreationOptional<Date>;

}