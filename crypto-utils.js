// crypto-utils.js

const crypto = require('crypto');

/**
 * Generates a key pair for RSA encryption/decryption.
 * @returns {Object} An object containing the public and private keys.
 */
function generateKeyPair() {
    try {
        const { publicKey, privateKey } = crypto.generateKeyPairSync('rsa', {
            modulusLength: 2048,
        });
        return { publicKey, privateKey };
    } catch (error) {
        throw new Error('Key generation failed: ' + error.message);
    }
}

/**
 * Signs a message using a private key.
 * @param {string} message - The message to be signed.
 * @param {string} privateKey - The private key used for signing.
 * @returns {string} The signature in base64 format.
 */
function signMessage(message, privateKey) {
    try {
        const sign = crypto.createSign('SHA256');
        sign.update(message);
        sign.end();
        return sign.sign(privateKey, 'base64');
    } catch (error) {
        throw new Error('Signing failed: ' + error.message);
    }
}

/**
 * Verifies the signature of a message using a public key.
 * @param {string} message - The original message.
 * @param {string} signature - The signature in base64 format to be verified.
 * @param {string} publicKey - The public key used for verification.
 * @returns {boolean} True if the signature is valid, false otherwise.
 */
function verifySignature(message, signature, publicKey) {
    try {
        const verify = crypto.createVerify('SHA256');
        verify.update(message);
        verify.end();
        return verify.verify(publicKey, signature, 'base64');
    } catch (error) {
        throw new Error('Verification failed: ' + error.message);
    }
}

module.exports = { generateKeyPair, signMessage, verifySignature };