let fs = require('fs')
let path = require('path')
let jwt = require('jsonwebtoken')

let privateKeyPath = path.join(__dirname, '../keys/privateKey.pem')
let publicKeyPath = path.join(__dirname, '../keys/publicKey.pem')

let privateKey = null
let publicKey = null

function getPrivateKey() {
    if (!privateKey) {
        privateKey = fs.readFileSync(privateKeyPath, 'utf8')
    }
    return privateKey
}

function getPublicKey() {
    if (!publicKey) {
        publicKey = fs.readFileSync(publicKeyPath, 'utf8')
    }
    return publicKey
}

module.exports = {
    signAccessToken: function (payload, options = {}) {
        return jwt.sign(payload, getPrivateKey(), {
            algorithm: 'RS256',
            expiresIn: '1d',
            ...options
        })
    },
    verifyAccessToken: function (token) {
        return jwt.verify(token, getPublicKey(), {
            algorithms: ['RS256']
        })
    }
}
