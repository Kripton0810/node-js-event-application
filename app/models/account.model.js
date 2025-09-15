export default (sequelize, DataTypes) => {
  const accountModel = sequelize.define(
    "Account",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      user_id: DataTypes.INTEGER,
      name: DataTypes.STRING,
      icon: DataTypes.STRING,
      is_active: DataTypes.BOOLEAN,
      status: DataTypes.ENUM("ACTIVE", "INACTIVE", "BLOCKED_BY_ADMIN"),
    },
    {
      timestamps: true,
      paranoid: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
      deletedAt: "deleted_at",
      tableName: "accounts",
    }
  );
  return accountModel;
};
