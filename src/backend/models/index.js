const User = require('./User');
const Product = require('./Product');
const CartItem = require('./CartItem');

// Un User a plusieurs CartItems
User.hasMany(CartItem, { foreignKey: 'userId' });
CartItem.belongsTo(User, { foreignKey: 'userId' });

// Un Product peut être dans plusieurs CartItems
Product.hasMany(CartItem, { foreignKey: 'productId' });
CartItem.belongsTo(Product, { foreignKey: 'productId' });

module.exports = { User, Product, CartItem };