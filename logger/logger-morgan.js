const path = require('path');
const os = require('os');
const fs = require('fs');
const morgan = require('morgan');

const folderLog = path.join(__dirname, 'logs');

const morganLogger = (baseFolder, filename) => {
    const user = os.userInfo().username;
    const userFolder = path.join(baseFolder, user);
    
    fs.mkdirSync(userFolder, { recursive: true });
    const stream = fs.createWriteStream(
        path.join(userFolder, filename),
        { flags: 'a' }
    );
     // Token personalizzato
    morgan.token('role', (req) => req.body?.role || 'no role');

      return morgan(
        ':date[iso] :remote-addr - :method :url :status :res[content-length] - :response-time ms | role=:role',
        { stream }
    );
};

module.exports = {morganLogger};