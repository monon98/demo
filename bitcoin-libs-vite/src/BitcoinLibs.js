
import * as bip32 from 'bip32';
import * as bip39 from 'bip39';
import * as ecpair from 'ecpair';
import * as bitcoin from 'bitcoinjs-lib'; // 假设你用到 bitcoinjs-lib
import ecc from '@bitcoinerlab/secp256k1';
// const tinysecp = require('tiny-secp256k1');
// import * as tinysecp from 'tiny-secp256k1';

// 导出需要的内容
export const BitcoinLibs = {
    bip32,
    bip39,
    ecpair,
    bitcoin,
    BIP32Factory: bip32.BIP32Factory, // 或者其他需要导出的内容
    // tinysecp,
    ecc,
};