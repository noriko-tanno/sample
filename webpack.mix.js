// es6形式のjsの記述があるファイルの先頭には下記のimport文を追加すること！！
//  import '@babel/polyfill'
const mix = require('laravel-mix');
const glob = require('glob');

// js設定
glob.sync("./public_html/common/src/js/*js").forEach(function (file) {
    mix.js(file, "./public_html/common/js");
});

// sass設定
glob.sync('./public_html/common/sass/!(_)*scss').map(function  (file) {     // アンダースコアが入ってないscssファイルをビルド対象とする
    mix.sass(file, './public_html/common/css');
});

mix.options({
    polyfills: [
        'Promise'
    ],
    processCssUrls: false,
    postCss: [
        require('css-mqpacker')(),              // メディアクエリをまとめる
        require('css-declaration-sorter')({
            order: 'smacss'                     // smacssの順番でソート
        }),
        require('autoprefixer')({
            grid: 'autoplace'							// CSS Grid対応
        })
    ],
});

mix.webpackConfig({
//  module: {
//    rules: [
//      {
//        enforce: 'pre', // preを指定することで、付いてないローダーより先に実行できる。
//        test: /\.(js|vue)$/,
//        loader: 'eslint-loader',
//        exclude: /node_modules/,
//        options: {
//          fix: true // Lint実行時に自動整形を行うかどうか。（prettierのルールで自動整形してくれる）
//        }
//      }
//    ]
//  },
	stats: {
		children: true,
	},
});



if(!mix.inProduction()) {
    mix.webpackConfig({
        devtool: "inline-source-map"                // sourcemapをインラインで記述する
    });
}