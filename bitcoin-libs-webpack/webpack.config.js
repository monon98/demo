const path = require('path');

module.exports = {
    mode: 'production', // 设置为生产模式
    entry: {
        main: [
            // './src/buffer.js',
            // './src/BitcoinLibs.js',
            './src/main.js',
        ]
    },
    output: {
        filename: 'bitcoin-libs-es5.js', // 输出文件名
        path: path.resolve(__dirname, 'dist'), // 输出文件路径
        library: 'BitcoinLibs', // 库的名称
        libraryTarget: 'umd', // 输出格式为 UMD
        globalObject: 'this', // 解决在 Node.js 环境下的问题
    },
    module: {
        rules: [
            {
                test: /\.js$/,
                exclude: /node_modules/,
                use: {
                    loader: 'babel-loader', // 使用 Babel 处理 JavaScript 文件
                    options: {
                        presets: [['@babel/preset-env', { targets: { esmodules: false } }]], // 输出 ES5
                    },
                },
            },
        ],
    },
    resolve: {
        extensions: ['.js', '.json'], // 添加对 .js 和 .json 的支持
        fallback: {
            buffer: require.resolve('buffer/'),
            stream: require.resolve('stream-browserify'),
        },
    },
    experiments: {
        asyncWebAssembly: true, // 启用 WebAssembly 支持
    },
};