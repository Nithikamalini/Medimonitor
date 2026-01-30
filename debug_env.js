require('dotenv').config();
console.log('DEBUG: USE_LOCAL_DB =', process.env.USE_LOCAL_DB);
console.log('DEBUG: PORT =', process.env.PORT);
console.log('DEBUG: DB TYPE =', typeof process.env.USE_LOCAL_DB);
