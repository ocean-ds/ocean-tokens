module.exports = {
  env: {
    commonjs: true,
    es2020: true,
    node: true,
  },
  extends: ['airbnb-base', 'plugin:prettier/recommended', 'prettier/prettier'],
  plugins: ['prettier'],
  parserOptions: {
    ecmaVersion: 12,
  },
  rules: {
    // Todo o código deste repositório é ferramenta de build: o pacote publicado
    // (dist/) só tem arquivos de token, sem import de biblioteca. Por isso as
    // bibliotecas de build ficam em devDependencies e não chegam a quem instala.
    'import/no-extraneous-dependencies': ['error', { devDependencies: true }],
  },
};
